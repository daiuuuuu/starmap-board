/* Pure helpers shared by the static frontend and the local backend.
 * Browser: window.StarmapShare · Node: import share from './share-core.js'
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.StarmapShare = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const has = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
  const clone = (value) => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));

  function equal(a, b) {
    if (a === b) return true;
    if (a === null || b === null || typeof a !== typeof b) return false;
    if (Array.isArray(a) || Array.isArray(b)) {
      if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
      for (let index = 0; index < a.length; index += 1) if (!equal(a[index], b[index])) return false;
      return true;
    }
    if (typeof a === 'object') {
      const aKeys = Object.keys(a).filter((key) => a[key] !== undefined);
      const bKeys = Object.keys(b).filter((key) => b[key] !== undefined);
      if (aKeys.length !== bKeys.length) return false;
      for (const key of aKeys) if (!has(b, key) || !equal(a[key], b[key])) return false;
      return true;
    }
    return false;
  }

  function mergePrimitiveArrays(base, local, remote, isSet) {
    if (!isSet) return null;
    const result = new Set(local);
    const baseSet = new Set(base);
    const localSet = new Set(local);
    const remoteSet = new Set(remote);
    for (const item of remote) if (!baseSet.has(item)) result.add(item);
    for (const item of baseSet) {
      if (localSet.has(item) || remoteSet.has(item)) continue;
      result.delete(item);
    }
    for (const item of localSet) {
      if (baseSet.has(item) && !remoteSet.has(item)) {
        // The other editor removed this member; removal wins unless it was re-added remotely.
        result.delete(item);
      }
    }
    return [...result];
  }

  function mergeArrays(base, local, remote, path, conflicts) {
    const keyed = [base, local, remote].every((list) => list.every((item) => isObject(item) && typeof item.id === 'string'))
      && [base, local, remote].every((list) => new Set(list.map((item) => item.id)).size === list.length);
    if (!keyed) {
      const mergedSet = mergePrimitiveArrays(base, local, remote, /\.deps$/.test(path));
      if (mergedSet) return mergedSet;
      conflicts.push(path || '$');
      return clone(local);
    }

    const baseMap = new Map(base.map((item) => [item.id, item]));
    const localMap = new Map(local.map((item) => [item.id, item]));
    const remoteMap = new Map(remote.map((item) => [item.id, item]));
    const orderedIds = [...localMap.keys(), ...remoteMap.keys().filter((id) => !localMap.has(id))];
    const result = [];
    for (const id of orderedIds) {
      const inBase = baseMap.has(id);
      const inLocal = localMap.has(id);
      const inRemote = remoteMap.has(id);
      const childPath = `${path || '$'}[${id}]`;
      if (inBase && inLocal && inRemote) {
        const item = mergeValue(baseMap.get(id), localMap.get(id), remoteMap.get(id), childPath, conflicts);
        if (item !== undefined) result.push(item);
      } else if (!inBase && inLocal && inRemote) {
        if (equal(localMap.get(id), remoteMap.get(id))) result.push(clone(localMap.get(id)));
        else {
          conflicts.push(childPath);
          result.push(clone(localMap.get(id)));
        }
      } else if (inBase && !inLocal && inRemote) {
        if (!equal(remoteMap.get(id), baseMap.get(id))) conflicts.push(childPath);
        // Local deletion wins (and is surfaced as a conflict when the item was edited remotely).
      } else if (inBase && inLocal && !inRemote) {
        if (equal(localMap.get(id), baseMap.get(id))) {
          // Remote deletion wins when this side did not touch the item.
        } else {
          conflicts.push(childPath);
          result.push(clone(localMap.get(id)));
        }
      } else if (!inBase && inLocal) {
        result.push(clone(localMap.get(id)));
      } else if (!inBase && inRemote) {
        result.push(clone(remoteMap.get(id)));
      }
    }
    return result;
  }

  function mergeObjects(base, local, remote, path, conflicts) {
    const result = {};
    const keys = new Set([...Object.keys(base), ...Object.keys(local), ...Object.keys(remote)]);
    for (const key of keys) {
      if (['__proto__', 'constructor', 'prototype'].includes(key)) {
        conflicts.push(`${path || '$'}.${key}`);
        continue;
      }
      const inBase = has(base, key);
      const inLocal = has(local, key);
      const inRemote = has(remote, key);
      const childPath = `${path ? `${path}.` : ''}${key}`;
      if (inBase && inLocal && inRemote) {
        result[key] = mergeValue(base[key], local[key], remote[key], childPath, conflicts);
      } else if (!inBase) {
        if (inLocal && inRemote) {
          if (equal(local[key], remote[key])) result[key] = clone(local[key]);
          else if (isObject(local[key]) && isObject(remote[key])) result[key] = mergeObjects({}, local[key], remote[key], childPath, conflicts);
          else if (Array.isArray(local[key]) && Array.isArray(remote[key])) result[key] = mergeArrays([], local[key], remote[key], childPath, conflicts);
          else {
            conflicts.push(childPath);
            result[key] = clone(local[key]);
          }
        } else if (inLocal) result[key] = clone(local[key]);
        else if (inRemote) result[key] = clone(remote[key]);
      } else if (!inLocal && !inRemote) {
        // Removed on both sides.
      } else if (!inLocal) {
        if (!equal(remote[key], base[key])) conflicts.push(childPath);
        // Local deletion wins; a remote edit is surfaced as a conflict.
      } else if (!inRemote) {
        if (!equal(local[key], base[key])) {
          conflicts.push(childPath);
          result[key] = clone(local[key]);
        }
        // Otherwise the remote deletion stands.
      }
    }
    return result;
  }

  function mergeValue(base, local, remote, path, conflicts) {
    if (equal(local, base)) return clone(remote);
    if (equal(remote, base)) return clone(local);
    if (equal(local, remote)) return clone(local);
    const allArrays = Array.isArray(base) && Array.isArray(local) && Array.isArray(remote);
    if (allArrays) return mergeArrays(base, local, remote, path, conflicts);
    const allObjects = isObject(base) && isObject(local) && isObject(remote);
    if (allObjects) return mergeObjects(base, local, remote, path, conflicts);
    // Last writer wins on a true same-field conflict, and reports the field.
    conflicts.push(path || '$');
    return clone(local);
  }

  /**
   * Merge two edits made against a common base. Local wins on true same-field
   * conflicts; the conflict paths let the UI tell people what happened.
   */
  // Archive/restore moves an item between two arrays. Before diffing, flatten
  // active + archived groups (and each group's active + archived tasks) into
  // one keyed collection with an internal __location field. This way "A edits
  // a task while B archives it" is a field merge (tasks are kept once, in the
  // archived collection), rather than a false delete/add that duplicates ids.
  function flattenBoard(board) {
    const flattenTask = (task, archived) => ({ ...task, __location: archived ? 'archived' : 'active' });
    const flattenGroup = (group, archived) => {
      const { tasks, archivedTasks, ...rest } = group;
      return {
        ...rest,
        __location: archived ? 'archived' : 'active',
        tasks: [...(tasks || []).map((task) => flattenTask(task, false)), ...(archivedTasks || []).map((task) => flattenTask(task, true))]
      };
    };
    return {
      groups: [
        ...(board.groups || []).map((group) => flattenGroup(group, false)),
        ...(board.archivedGroups || []).map((group) => flattenGroup(group, true))
      ]
    };
  }

  function unflattenBoard(flat) {
    const groups = [];
    const archivedGroups = [];
    for (const group of flat.groups || []) {
      const { __location, tasks, ...rest } = group;
      const activeTasks = [];
      const archivedTasks = [];
      for (const task of tasks || []) {
        const { __location: taskLocation, ...cleanTask } = task;
        if (taskLocation === 'archived') archivedTasks.push(cleanTask);
        else activeTasks.push(cleanTask);
      }
      const cleanGroup = { ...rest, tasks: activeTasks, archivedTasks };
      if (__location === 'archived') archivedGroups.push(cleanGroup);
      else groups.push(cleanGroup);
    }
    return { groups, archivedGroups };
  }

  function threeWayMerge(base, local, remote) {
    const conflicts = [];
    const boardLike = isObject(base) && isObject(local) && isObject(remote)
      && Array.isArray(base.groups) && Array.isArray(local.groups) && Array.isArray(remote.groups);
    let board;
    if (boardLike) {
      const flat = mergeValue(flattenBoard(base), flattenBoard(local), flattenBoard(remote), '', conflicts);
      board = unflattenBoard(flat);
    } else {
      board = mergeValue(base, local, remote, '', conflicts);
    }
    return { board, conflicts: conflicts.map((path) => path.replace(/\.__location$/, '')) };
  }

  function boardsEqual(a, b) {
    return equal(a, b);
  }

  function resolveConfig(config, locationLike) {
    const loc = locationLike || (typeof location !== 'undefined' ? location : null);
    const cfg = config || {};
    if (!loc) return { enabled: false, ready: false, apiBase: '', key: '' };
    const hash = new URLSearchParams(String(loc.hash || '').replace(/^#/, ''));
    const key = String(hash.get('key') || cfg.key || '').trim();
    // A double-clicked local demo must stay a local demo even after config.js
    // has been filled with a tunnel URL for GitHub Pages. File URLs only enter
    // shared mode when a key is explicitly present.
    if (loc.protocol === 'file:' && !key) return { enabled: false, ready: false, apiBase: '', key: '' };
    let apiBase = String(hash.get('api') || cfg.apiBase || '').trim().replace(/\/+$/, '');
    if (!apiBase && key && /^https?:$/i.test(loc.protocol || '')) {
      const loopback = ['localhost', '127.0.0.1', '::1', '[::1]'].includes(loc.hostname);
      if (loopback) apiBase = loc.origin;
      else return { enabled: true, ready: false, apiBase: '', key, reason: 'missing-api' };
    }
    const isHttp = /^https?:\/\//i.test(apiBase);
    if (!isHttp && !key) return { enabled: false, ready: false, apiBase: '', key: '' };
    if (!isHttp) return { enabled: false, ready: false, apiBase: '', key };
    if (!key) return { enabled: true, ready: false, apiBase, key: '', reason: 'missing-key' };
    return { enabled: true, ready: true, apiBase, key };
  }

  async function requestJson(url, options, timeoutMs = 5000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { ...options, signal: controller.signal, cache: 'no-store' });
      let data = null;
      try { data = await response.json(); } catch (error) { data = null; }
      if (!response.ok) {
        const error = new Error((data && data.error) || `HTTP ${response.status}`);
        error.code = response.status === 403 && data && data.error === 'read_only' ? 'read_only'
          : response.status === 401 || response.status === 403 ? 'unauthorized'
          : response.status === 409 ? 'stale' : response.status === 400 ? 'invalid'
            : response.status === 413 ? 'too_large' : 'server';
        error.status = response.status;
        error.data = data;
        throw error;
      }
      return data;
    } catch (error) {
      if (error.name === 'AbortError') {
        const timeoutError = new Error('request timed out');
        timeoutError.code = 'timeout';
        throw timeoutError;
      }
      if (!error.code) error.code = 'network';
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchBoard(cfg, timeoutMs = 5000) {
    return requestJson(`${cfg.apiBase}/api/board`, {
      method: 'GET',
      headers: { 'X-Board-Key': cfg.key, Accept: 'application/json' }
    }, timeoutMs);
  }

  async function saveBoard(cfg, baseRevision, board, timeoutMs = 7000) {
    return requestJson(`${cfg.apiBase}/api/board`, {
      method: 'PUT',
      headers: { 'X-Board-Key': cfg.key, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ baseRevision, board })
    }, timeoutMs);
  }

  async function health(apiBase, timeoutMs = 3000) {
    return requestJson(`${String(apiBase).replace(/\/+$/, '')}/api/health`, { method: 'GET' }, timeoutMs);
  }

  return { equal, clone, threeWayMerge, boardsEqual, resolveConfig, fetchBoard, saveBoard, health };
});
