const STATUSES = new Set(['todo', 'doing', 'blocked', 'done']);
const GROUP_KEYS = new Set(['id', 'name', 'period', 'updated', 'summary', 'tasks', 'archivedTasks', 'archivedAt']);
const TASK_KEYS = new Set(['id', 'name', 'goal', 'due', 'nodes', 'archivedAt']);
const NODE_KEYS = new Set(['id', 'name', 'status', 'owner', 'due', 'pos', 'deps', 'desc', 'next', 'waiting', 'impact', 'createdAt', 'statusChangedAt', 'updatedAt', 'links']);
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

function fail(message) {
  throw new ValidationError(message);
}

function checkKeys(value, allowed, label) {
  for (const key of Object.keys(value)) if (!allowed.has(key)) fail(`${label} has an unknown field`);
}

function checkString(value, label, maxLength) {
  if (typeof value !== 'string') fail(`${label} must be a string`);
  if (value.length > maxLength) fail(`${label} is too long`);
  return value;
}

function checkOptionalString(value, key, label, maxLength) {
  if (value[key] !== undefined) checkString(value[key], `${label}.${key}`, maxLength);
}

function checkPair(value, label, min, max) {
  if (!Array.isArray(value) || value.length !== 2
    || value.some((item) => typeof item !== 'number' || !Number.isFinite(item) || item < min || item > max)) {
    fail(`${label} must be two finite numbers in range`);
  }
  return value;
}

function checkNode(node, taskLabel, ids) {
  if (!isObject(node)) fail(`${taskLabel} has an invalid node`);
  const label = `node`;
  checkKeys(node, NODE_KEYS, label);
  const id = checkString(node.id, 'node.id', 100);
  if (!id.trim()) fail('node.id must not be empty');
  if (ids.has(id)) fail('duplicate node id');
  ids.add(id);
  checkString(node.name, 'node.name', 100);
  if (!STATUSES.has(node.status)) fail('node.status is invalid');
  checkString(node.owner, 'node.owner', 80);
  checkString(node.due, 'node.due', 20);
  if (!isObject(node.pos)) fail('node.pos must be an object');
  checkKeys(node.pos, new Set(['w', 'm']), 'node.pos');
  checkPair(node.pos.w, 'node.pos.w', -10000, 10000);
  if (node.pos.m !== undefined) checkPair(node.pos.m, 'node.pos.m', 0, 1);
  if (!Array.isArray(node.deps) || node.deps.length > 200) fail('node.deps must be an array of at most 200 ids');
  for (const dep of node.deps) {
    checkString(dep, 'node.deps[]', 100);
    if (!dep.trim()) fail('node.deps contains an empty id');
  }
  for (const [key, max] of [['desc', 2000], ['next', 1000], ['waiting', 1000], ['impact', 1000], ['links', 5000], ['createdAt', 40], ['statusChangedAt', 40], ['updatedAt', 40]]) {
    checkOptionalString(node, key, 'node', max);
  }
}

function checkTask(task, groupLabel, taskIds) {
  if (!isObject(task)) fail(`${groupLabel} has an invalid task`);
  checkKeys(task, TASK_KEYS, 'task');
  const id = checkString(task.id, 'task.id', 100);
  if (!id.trim()) fail('task.id must not be empty');
  if (taskIds.has(id)) fail('duplicate task id');
  taskIds.add(id);
  checkString(task.name, 'task.name', 100);
  for (const [key, max] of [['goal', 1000], ['due', 20], ['archivedAt', 40]]) checkOptionalString(task, key, 'task', max);
  if (!Array.isArray(task.nodes) || task.nodes.length > 2000) fail('task.nodes must be an array');
  const ids = new Set();
  for (const node of task.nodes) checkNode(node, `task ${id}`, ids);
  return task.nodes.length;
}

function checkGroup(group, groupIds, taskIds) {
  if (!isObject(group)) fail('invalid group');
  checkKeys(group, GROUP_KEYS, 'group');
  const id = checkString(group.id, 'group.id', 100);
  if (!id.trim()) fail('group.id must not be empty');
  if (groupIds.has(id)) fail('duplicate group id');
  groupIds.add(id);
  checkString(group.name, 'group.name', 100);
  for (const [key, max] of [['period', 100], ['updated', 80], ['summary', 1000], ['archivedAt', 40]]) checkOptionalString(group, key, 'group', max);
  if (!Array.isArray(group.tasks)) fail('group.tasks must be an array');
  if (!Array.isArray(group.archivedTasks)) fail('group.archivedTasks must be an array');
  if (group.tasks.length + group.archivedTasks.length > 2000) fail('too many tasks in a group');
  let nodes = 0;
  for (const task of [...group.tasks, ...group.archivedTasks]) nodes += checkTask(task, `group ${id}`, taskIds);
  return nodes;
}

/**
 * Validate and return the canonical board object. Only the fields the
 * frontend actually uses are accepted, so arbitrary JSON cannot be stored.
 */
export function validateBoard(input) {
  if (!isObject(input)) fail('board must be an object');
  checkKeys(input, new Set(['groups', 'archivedGroups']), 'board');
  if (!Array.isArray(input.groups)) fail('board.groups must be an array');
  if (input.archivedGroups !== undefined && !Array.isArray(input.archivedGroups)) fail('board.archivedGroups must be an array');
  if (input.groups.length + (input.archivedGroups ? input.archivedGroups.length : 0) > 500) fail('too many groups');
  if (input.groups.length === 0) fail('at least one active group is required');
  const groupIds = new Set();
  const taskIds = new Set();
  let nodes = 0;
  for (const group of input.groups) nodes += checkGroup(group, groupIds, taskIds);
  for (const group of input.archivedGroups || []) nodes += checkGroup(group, groupIds, taskIds);
  if (nodes > 5000) fail('too many nodes');
  return { groups: input.groups, archivedGroups: input.archivedGroups || [] };
}

export function validateRev(value) {
  if (!Number.isInteger(value) || value < 1 || value > 1e12) fail('baseRevision must be a positive integer');
  return value;
}
