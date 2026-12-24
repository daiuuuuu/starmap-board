---
name: 星图 · 工作进展看板
description: A working star atlas with a rail-owned roster, default-todo nodes, four large filled-circle status icons (green check, orange play, red exclamation, yellow centre dot), an editable group summary and node fields, asymmetric safe areas, a vertically stretching map, a rail archive, a printable PDF task report for the active group, and an optional work-hours shared mode (GitHub Pages front end, local Node/SQLite backend, HTTPS tunnel, opaque connection gate, neutral sync status, editable and read-only link capabilities).
colors:
  ink: '#0b0b0b'
  ink-hover: '#262626'
  night: '#0b0b0b'
  paper: '#f5f5f2'
  paper-raised: '#ffffff'
  paper-deep: '#ebebe7'
  line: '#cdcdc8'
  line-strong: '#aeaea8'
  line-soft: '#e1e1dc'
  text: '#111111'
  text-2: '#3d3d3a'
  text-3: '#585854'
  night-text: '#f5f5f1'
  night-muted: '#a6a6a0'
  night-line: rgba(255, 255, 255, 0.15)
  complete-mark: '#1a7f47'
  complete-mark-on-dark: '#70df9c'
  status-done: '#1a7f47'
  status-done-bright: '#70df9c'
  status-done-fill: '#2e9d61'
  status-done-soft: '#edf8f1'
  status-todo: '#7a5200'
  status-todo-bright: '#f1d36b'
  status-todo-fill: '#e0bd45'
  status-todo-soft: '#fbf3d5'
  status-doing: '#a8450a'
  status-doing-bright: '#ffb069'
  status-doing-fill: '#e8872f'
  status-doing-soft: '#fff0de'
  status-blocked: '#b42318'
  status-blocked-bright: '#ff9292'
  status-blocked-fill: '#d24e41'
  status-blocked-soft: '#fdeae7'
typography:
  display:
    fontFamily: '"Noto Serif SC", "Songti SC", "STSong", serif'
    fontSize: clamp(29px, 2.5vw, 42px)
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.01em
  headline:
    fontFamily: '"Noto Serif SC", "Songti SC", "STSong", serif'
    fontSize: clamp(23px, 1.95vw, 31px)
    fontWeight: 700
    lineHeight: 1.28
    letterSpacing: 0.005em
  title:
    fontFamily: '"Noto Serif SC", "Songti SC", "STSong", serif'
    fontSize: clamp(16px, 1.25vw, 20px)
    fontWeight: 700
    lineHeight: 1.35
  numeral:
    fontFamily: '"Noto Serif SC", "Songti SC", "STSong", serif'
    fontSize: clamp(25px, 2.1vw, 36px)
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.01em
    fontFeature: tabular-nums lining-nums
  body:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: clamp(12px, 0.9vw, 13.5px)
    fontWeight: 400
    lineHeight: 1.66
  action:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1
  rail-action:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: clamp(12px, 0.86vw, 13px)
    fontWeight: 600
    lineHeight: 1.2
  nav-task:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: clamp(12px, 0.9vw, 13px)
    fontWeight: 500
    lineHeight: 1.5
  field:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  field-small:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.55
  status-option:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: clamp(11px, 0.82vw, 12px)
    fontWeight: 500
    lineHeight: 1.3
  badge:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 10.5px
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.45
  meta:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 10.5px
    fontWeight: 400
    lineHeight: 1.5
  node-title:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.38
    letterSpacing: 0.01em
  linear-label:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: clamp(11.5px, 0.9vw, 13px)
    fontWeight: 600
    lineHeight: 18px
  linear-time:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: clamp(9px, 0.76vw, 10.5px)
    fontWeight: 400
    lineHeight: 15px
    fontFeature: tabular-nums
  remark-label:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 10.5px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0.04em
  link-field:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.65
  group-summary:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: clamp(12.5px, 0.95vw, 14px)
    fontWeight: 400
    lineHeight: 1.6
  export-button:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.4
  menu-item:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 12.5px
    fontWeight: 500
    lineHeight: 1.45
  archive-name:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: clamp(11.5px, 0.86vw, 12.5px)
    fontWeight: 500
    lineHeight: 1.45
  microcopy:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 10px
    fontWeight: 400
    lineHeight: 1.45
  gate-title:
    fontFamily: '"Noto Serif SC", "Songti SC", "STSong", serif'
    fontSize: clamp(27px, 3vw, 36px)
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: 0.01em
  gate-body:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.75
  sync-status:
    fontFamily: '"Noto Sans SC", "Microsoft YaHei", "PingFang SC", sans-serif'
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.7
rounded:
  micro: 5px
  inline-meta: 6px
  inline-field: 7px
  sm: 8px
  compact: 9px
  control: 10px
  node: 11px
  menu: 12px
  panel-mobile: 16px
  dialog-mobile: 17px
  panel: 18px
  dialog: 20px
  pill: 999px
spacing:
  '4': 4px
  '6': 6px
  '8': 8px
  '10': 10px
  '12': 12px
  '16': 16px
  '20': 20px
  '24': 24px
  '32': 32px
  page-gutter-left: clamp(12px, 1.95vw, 32px)
  page-gutter-right: clamp(10px, 1.4vw, 24px)
  rail-w: clamp(216px, 17vw, 280px)
  detail-w: clamp(304px, 25vw, 388px)
  chart-min-h: clamp(296px, 34vh, 430px)
  linear-step-min: clamp(118px, 9.3vw, 148px)
components:
  button-primary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper-raised}'
    typography: '{typography.action}'
    rounded: '{rounded.control}'
    padding: 0 14px
    height: 38px
  button-primary-hover:
    backgroundColor: '{colors.ink-hover}'
    textColor: '{colors.paper-raised}'
  button-ghost:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    typography: '{typography.action}'
    rounded: '{rounded.control}'
    padding: 0 14px
    height: 38px
  button-ghost-hover:
    backgroundColor: '{colors.paper-deep}'
    textColor: '{colors.ink}'
  rail-action-primary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper-raised}'
    typography: '{typography.rail-action}'
    rounded: '{rounded.compact}'
    padding: 0 12px
    height: clamp(35px, 4vh, 40px)
    width: 100%
  rail-action-primary-hover:
    backgroundColor: '{colors.ink-hover}'
    textColor: '{colors.paper-raised}'
  rail-action-secondary:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    typography: '{typography.rail-action}'
    rounded: '{rounded.compact}'
    padding: 0 12px
    height: clamp(35px, 4vh, 40px)
    width: 100%
  rail-action-secondary-hover:
    backgroundColor: '{colors.paper-deep}'
    textColor: '{colors.ink}'
  rail-shell:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    width: '{spacing.rail-w}'
  nav-task:
    backgroundColor: transparent
    textColor: '{colors.text-2}'
    typography: '{typography.nav-task}'
    rounded: '{rounded.sm}'
    padding: 5px 9px
  nav-task-active:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper-raised}'
    typography: '{typography.nav-task}'
    rounded: '{rounded.sm}'
    padding: 5px 9px
  group-item-active:
    backgroundColor: '#efefeb'
    textColor: '{colors.ink}'
    rounded: '{rounded.compact}'
    padding: 7px 6px 7px 8px
  group-chevron:
    textColor: '#8d8d87'
    width: 14px
    height: 14px
  view-switch:
    backgroundColor: '{colors.paper-deep}'
    rounded: '{rounded.node}'
    padding: 3px
  view-switch-active:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.ink}'
    typography: '{typography.nav-task}'
    rounded: '{rounded.sm}'
    padding: 5px 10px
    height: 32px
  field-input:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    typography: '{typography.field}'
    rounded: '{rounded.control}'
    padding: 0 11px
    height: 41px
  status-option:
    typography: '{typography.status-option}'
    rounded: '{rounded.sm}'
    padding: 5px 3px
    height: clamp(32px, 2.6vw, 38px)
  status-badge:
    typography: '{typography.badge}'
    rounded: '{rounded.pill}'
    padding: 2px 7px 2px 5px
  map-panel:
    backgroundColor: '{colors.night}'
    textColor: '{colors.night-text}'
    rounded: '{rounded.panel}'
  map-node:
    backgroundColor: transparent
    textColor: '{colors.night-text}'
    typography: '{typography.node-title}'
    rounded: '{rounded.node}'
    padding: 8px 10px 8px 8px
  map-node-selected:
    backgroundColor: '#1d1d1d'
    textColor: '#ffffff'
    typography: '{typography.node-title}'
    rounded: '{rounded.node}'
    padding: 8px 10px 8px 8px
  map-node-dragging:
    backgroundColor: '{colors.ink-hover}'
    textColor: '#ffffff'
  linear-panel:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    rounded: '{rounded.panel}'
    padding: clamp(8px, 1.2vh, 12px) clamp(12px, 1.4vw, 20px) clamp(7px, 1vh, 10px)
  linear-node:
    backgroundColor: transparent
    textColor: '{colors.text-2}'
    typography: '{typography.linear-label}'
    rounded: '{rounded.compact}'
    padding: 0 5px 1px
  linear-label:
    textColor: '{colors.text-2}'
    typography: '{typography.linear-label}'
    height: 18px
  linear-created:
    textColor: '{colors.text-3}'
    typography: '{typography.linear-time}'
    height: 15px
  linear-status-time:
    textColor: '{colors.text-3}'
    typography: '{typography.linear-time}'
    height: 15px
  linear-time-selected:
    textColor: '{colors.text-2}'
  linear-nav-btn:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.ink}'
    rounded: '{rounded.inline-meta}'
    width: 24px
    height: 24px
  linear-nav-btn-hover:
    backgroundColor: '{colors.paper-deep}'
    textColor: '{colors.ink}'
  detail-panel:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    rounded: '{rounded.panel}'
    padding: clamp(14px, 1.3vw, 19px) clamp(14px, 1.3vw, 19px) clamp(12px, 1.1vw, 16px)
  detail-title-input:
    backgroundColor: transparent
    textColor: '{colors.ink}'
    typography: '{typography.headline}'
    rounded: '{rounded.inline-field}'
    padding: 2px 5px
  detail-desc-input:
    backgroundColor: transparent
    textColor: '{colors.text-2}'
    typography: '{typography.body-small}'
    rounded: '{rounded.inline-field}'
    padding: 4px 5px
  detail-remark-label:
    textColor: '{colors.text-3}'
    typography: '{typography.remark-label}'
  meta-input:
    backgroundColor: transparent
    textColor: '{colors.text}'
    typography: '{typography.field-small}'
    rounded: '{rounded.inline-meta}'
    padding: 2px 5px
    height: clamp(26px, 2.1vw, 30px)
  sheet-dialog:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    typography: '{typography.field}'
    rounded: '{rounded.dialog}'
    width: min(560px, calc(100vw - 28px))
  task-check:
    textColor: '{colors.status-done}'
    size: 16px
  task-check-active:
    textColor: '{colors.status-done-bright}'
  task-check-archived:
    textColor: '{colors.status-done}'
    size: 14px
  nav-more-btn:
    backgroundColor: transparent
    textColor: '{colors.text-3}'
    rounded: '{rounded.inline-meta}'
    width: 26px
    height: 26px
  nav-more-btn-hover:
    backgroundColor: '{colors.paper-deep}'
    textColor: '{colors.ink}'
  nav-more-btn-active:
    textColor: '#c9c9c3'
  nav-more-btn-active-hover:
    backgroundColor: rgba(255, 255, 255, 0.16)
    textColor: '#ffffff'
  nav-menu:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    rounded: '{rounded.menu}'
    padding: 5px
    width: 216px
  nav-menu-item:
    backgroundColor: transparent
    textColor: '{colors.text}'
    typography: '{typography.menu-item}'
    rounded: '{rounded.inline-field}'
    padding: 7px 9px
    width: 100%
  nav-menu-item-hover:
    backgroundColor: '{colors.paper-deep}'
    textColor: '{colors.text}'
  archive-row:
    backgroundColor: transparent
    textColor: '{colors.text-2}'
    rounded: '{rounded.sm}'
    padding: 5px 2px 5px 7px
  archive-row-hover:
    backgroundColor: '{colors.paper-deep}'
    textColor: '{colors.text-2}'
  archive-name:
    textColor: '{colors.text-2}'
    typography: '{typography.archive-name}'
  archive-meta:
    textColor: '{colors.text-3}'
    typography: '{typography.microcopy}'
  archive-action:
    backgroundColor: transparent
    textColor: '{colors.text-3}'
    rounded: '{rounded.micro}'
    padding: 4px
  archive-action-hover:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.ink}'
  detail-link-input:
    textColor: '{colors.text}'
    typography: '{typography.link-field}'
    rounded: '{rounded.control}'
    padding: 8px 10px
    width: 100%
  detail-footer-actions:
    textColor: '{colors.text-3}'
    typography: '{typography.meta}'
    width: 100%
  detail-delete-btn:
    backgroundColor: transparent
    textColor: '{colors.text-3}'
    typography: '{typography.meta}'
    padding: '0'
  detail-delete-btn-hover:
    backgroundColor: transparent
    textColor: '{colors.ink}'
  status-option-todo:
    backgroundColor: '{colors.status-todo-soft}'
    textColor: '{colors.status-todo}'
    typography: '{typography.status-option}'
    rounded: '{rounded.sm}'
    padding: 5px 3px
    height: clamp(32px, 2.6vw, 38px)
  status-option-todo-active:
    backgroundColor: '{colors.status-todo}'
    textColor: '{colors.paper-raised}'
    typography: '{typography.status-option}'
    rounded: '{rounded.sm}'
    padding: 5px 3px
    height: clamp(32px, 2.6vw, 38px)
  status-badge-todo:
    backgroundColor: '{colors.status-todo-soft}'
    textColor: '{colors.status-todo}'
    typography: '{typography.badge}'
    rounded: '{rounded.pill}'
    padding: 2px 7px 2px 5px
  status-option-doing:
    backgroundColor: '{colors.status-doing-soft}'
    textColor: '{colors.status-doing}'
    typography: '{typography.status-option}'
    rounded: '{rounded.sm}'
    padding: 5px 3px
    height: clamp(32px, 2.6vw, 38px)
  status-option-doing-active:
    backgroundColor: '{colors.status-doing}'
    textColor: '{colors.paper-raised}'
    typography: '{typography.status-option}'
    rounded: '{rounded.sm}'
    padding: 5px 3px
    height: clamp(32px, 2.6vw, 38px)
  status-badge-doing:
    backgroundColor: '{colors.status-doing-soft}'
    textColor: '{colors.status-doing}'
    typography: '{typography.badge}'
    rounded: '{rounded.pill}'
    padding: 2px 7px 2px 5px
  status-option-blocked:
    backgroundColor: '{colors.status-blocked-soft}'
    textColor: '{colors.status-blocked}'
    typography: '{typography.status-option}'
    rounded: '{rounded.sm}'
    padding: 5px 3px
    height: clamp(32px, 2.6vw, 38px)
  status-option-blocked-active:
    backgroundColor: '{colors.status-blocked}'
    textColor: '{colors.paper-raised}'
    typography: '{typography.status-option}'
    rounded: '{rounded.sm}'
    padding: 5px 3px
    height: clamp(32px, 2.6vw, 38px)
  status-badge-blocked:
    backgroundColor: '{colors.status-blocked-soft}'
    textColor: '{colors.status-blocked}'
    typography: '{typography.badge}'
    rounded: '{rounded.pill}'
    padding: 2px 7px 2px 5px
  status-option-done:
    backgroundColor: '{colors.status-done-soft}'
    textColor: '{colors.status-done}'
    typography: '{typography.status-option}'
    rounded: '{rounded.sm}'
    padding: 5px 3px
    height: clamp(32px, 2.6vw, 38px)
  status-option-done-active:
    backgroundColor: '{colors.status-done}'
    textColor: '{colors.paper-raised}'
    typography: '{typography.status-option}'
    rounded: '{rounded.sm}'
    padding: 5px 3px
    height: clamp(32px, 2.6vw, 38px)
  status-badge-done:
    backgroundColor: '{colors.status-done-soft}'
    textColor: '{colors.status-done}'
    typography: '{typography.badge}'
    rounded: '{rounded.pill}'
    padding: 2px 7px 2px 5px
  progress-seg-todo:
    backgroundColor: '{colors.status-todo-fill}'
  progress-seg-doing:
    backgroundColor: '{colors.status-doing-fill}'
  progress-seg-done:
    backgroundColor: '{colors.status-done-fill}'
  group-summary-input:
    backgroundColor: transparent
    textColor: '{colors.text-2}'
    typography: '{typography.group-summary}'
    rounded: '{rounded.inline-field}'
    padding: 2px 5px
  group-summary-input-hover:
    backgroundColor: '#fbfbf8'
    textColor: '{colors.text-2}'
  group-summary-input-focus:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text-2}'
  export-btn:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    typography: '{typography.export-button}'
    rounded: '{rounded.compact}'
    padding: 7px 11px
  export-btn-hover:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper-raised}'
  print-report:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
  print-status-done:
    backgroundColor: '{colors.status-done-soft}'
    textColor: '{colors.status-done}'
  print-status-doing:
    backgroundColor: '{colors.status-doing-soft}'
    textColor: '{colors.status-doing}'
  print-status-blocked:
    backgroundColor: '{colors.status-blocked-soft}'
    textColor: '{colors.status-blocked}'
  print-status-todo:
    backgroundColor: '{colors.status-todo-soft}'
    textColor: '{colors.status-todo}'
  print-complete:
    textColor: '{colors.status-done}'
  shared-gate:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.text}'
  shared-gate-card:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    rounded: '{rounded.panel}'
    padding: clamp(24px, 4vw, 42px)
  shared-gate-brand:
    textColor: '{colors.text-3}'
  shared-gate-title:
    textColor: '{colors.text}'
    typography: '{typography.gate-title}'
  shared-gate-body:
    textColor: '{colors.text-2}'
    typography: '{typography.gate-body}'
  shared-gate-note:
    textColor: '{colors.text-3}'
  shared-gate-retry:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.text}'
    typography: '{typography.export-button}'
    rounded: '{rounded.compact}'
    padding: 7px 11px
  shared-gate-retry-hover:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper-raised}'
  sync-status:
    textColor: '{colors.text-3}'
    typography: '{typography.sync-status}'
---

# Design System: 星图 · 工作进展看板

## Overview

**Creative North Star: "The Ink Star Atlas"**

星图 turns a work-tracking board into a one-page working star atlas drawn on white paper. One shared board serves the owner and every reader — no account role switch and no second interface; optional shared mode offers two link-level capabilities, an editable link and a read-only view link. The white left rail holds the whole roster: the stacked 新建任务 / 添加分组 actions, the 任务分组 heading, every group and task nested beneath its group, a ⋯ action button on every active row, and a 已归档 section at the rail's foot. A task that has completed every node earns a green check before its name; archiving moves finished work into that section with 恢复 / 删除, while permanent deletion asks for confirmation. The page head carries the group title, period pill and an editable summary; the old 本周重点 line, copy-link control and round avatar are gone. The top bar's right side now holds only 导出任务看板 PDF, which opens the browser print flow for a report of the current active group. The stage presents one task at a time: a night-toned star plate with freely placed star nodes, a single white linear-progress strip beneath it, and a white detail card on the right that is edited in place. The card no longer shows a 前置节点 row or inline save/persistence hints; below 负责人 and 计划日期 sits one unnamed work-links-or-text box, and beneath it a right-aligned 删除节点 text action. That action asks a native confirm; the selected node leaves the task, its id is cut from every remaining node's dependencies, and a 0-node task stays alive as an honest empty state with 新建节点 at hand.

The base palette is still paper white, ink and neutral grey, but node status now carries four semantic colour families: done green, todo yellow, doing orange and blocked red. Each family has a deep ink for paper text, a bright accent for the night plate, a fill for overview progress and a soft tint for inactive status buttons and badges; they are used only for status and never as decoration. Off-white paper carries the white rail, card, linear panel, list and dialogs; the star plate is the only large dark surface. Every task node starts at 待开始 (todo): the seeded demo opens at 0 / 17 complete in 增长实验 with all eight status icons as large yellow filled circles with dark centre dots, and new nodes and both new-task templates create todo nodes too. Status now reads through four large filled circles with contrasting inner glyphs — a check, a play triangle, an exclamation and a centre dot — always paired with text. The only repeating texture is the 135° red hatching behind blocked surfaces for 需关注 (attention); it is a background, never an icon. Completion is derived from the nodes that remain: deleting the done node or nodes that made a task complete immediately removes its green check and relocks archiving.

The page now breathes through asymmetric safe areas, wider on the left: `--page-gutter-left: clamp(12px, 1.95vw, 32px)` and `--page-gutter-right: clamp(10px, 1.4vw, 24px)` — 28.08px / 20.16px at 1440, 32px / 24px at 1920, 24.96px / 17.92px at 1280, 19.968px / 14.336px at 1024 and 12px / 10px at 390. The sticky topbar and `main` both take those tokens, so their left and right edges align; the rail adds its own `clamp(12px, 1.2vw, 18px)` horizontal padding, and `main` has no max-width. Rail width, detail width, display type, chart minimum height and linear columns stay on viewport-clamped bounds; the linear column minimum is now `clamp(118px, 9.3vw, 148px)`, keeping all eight demo columns visible at 1280 and above (1440: 137.6px steps, no arrows). On desktop chart view the whole sheet fills the viewport height: the shell is at least 100vh, main is a growing column, and the workspace grid treats the star plate plus card as its flexible first row and the linear strip as an auto-height last row. With the weekly-focus line removed, the star stage stretches further: 381.8px at 1440×900, 523.8px at 1920×1080, 370.6px at 1600×900 and 314.9px at 1280×800, while the white linear panel docks flush with the workspace bottom, just above the footer (its bottom sits at 861.1px in a 900px viewport); list view and the ≤1160px stacked flow reset to natural heights. The linear strip reads in two clocks: node name and 创建 YYYY-MM-DD HH:mm above the 2px ink rule, the circular status marker on the rule, and 更改 YYYY-MM-DD HH:mm below it. Creation time is fixed; only the four status buttons move the status time. The card's 备注 is a directly editable, visibly labelled field; below 负责人 / 计划日期 sits the unnamed multi-line work-links box (aria-label 工作链接或文字) and a right-aligned 删除节点 action. All content edits, including the links text, update node content and updatedAt only; they never change status or statusChangedAt. There is still no separate edit-node button, no add-note flow, no notes list and no role view. A task with zero nodes hides the linear strip and keeps the same workspace fill: at 1440×900 the star-map panel and its stretching detail card take the whole remaining row (the map panel is 612.6px tall, its header 47.7px, the centered empty message 562.9px) and the page still fits 900px.

The build now offers two runtime modes of the same interface. With `apiBase` empty and no key it is the local demo described above: all board state lives only in this browser's `starmap-demo-v5`. Shared mode is optional and configured, not a screen toggle: a GitHub Pages static front end calls a Node/SQLite service on the owner's work PC through an HTTPS tunnel; `config.js` holds the public `apiBase`, the secret rides in the link fragment `#key=…` and is sent as `X-Board-Key`. While the PC and tunnel are online, every visitor with the editable link reads and edits the same board, while a separate view-only link opens that same live board with editing disabled; changes sync across browsers by roughly 1.5-second polling and `baseRevision` three-way merges. After hours the PC may be off and the board is simply unavailable: the app is replaced by a full-viewport paper gate and made inert, with no cached data, no read-only snapshot and no offline editing. The shared chrome is limited to that gate and a neutral footer sync status (plus shared wording in the rail and footer); all other layout and interaction rules below are unchanged.

Round 12 makes the view-only capability explicit. The server derives `role: "edit" | "view"` from the key presented in `X-Board-Key` (constant-time comparison; an unknown key is 401) and returns it with the same board from `GET /api/board`. The edit key may also PUT `/api/board` and GET `/api/revisions`; the view key may GET `/api/board` only — its PUT and `/api/revisions` return 403 `read_only`. The view page is the same board with the same layout, palette, navigation, selection, live polling and PDF export, not a second screen or cached copy, but all editing affordances are hidden or readOnly (see Read-only link view). Permissions stop at the link level: edit-link holders can edit, view-link holders can read while the PC is online; there are no per-person accounts, audit, expiry or granular revocation.

**Key Characteristics:**
- One shared board, two runtime modes and two link capabilities: the same roster, map, linear strip, card, layout and palette serve every visitor; there is no account role switch or second interface. The default is a single-browser local demo; configured shared mode gives edit-link holders view + edit and view-link holders a live read-only view while the work PC is online.
- Optional shared work-hours mode: a GitHub Pages static front end plus a local Node/SQLite service behind an HTTPS tunnel; public `apiBase` in `config.js`, secret `#key=…` in the link fragment and sent as `X-Board-Key`; edit-link holders can view and edit while the work PC is online, while a distinct view-only link can only view; after hours a full-viewport neutral gate replaces the board, with an inert app, truthful footer sync dot and no cached or offline data.
- Read-only live view: a view link returns role view from the server, gets the same board with hidden create/⋯/archive/restore/delete affordances, readOnly fields, disabled status buttons that keep their colour, no dragging or save queue, read-only copy/ARIA, and still keeps navigation, task/view switching, live polling and PDF export.
- The rail owns the roster, now with two full-width stacked actions above the 任务分组 heading and a star mark, name and static down-chevron on every always-expanded group.
- Four semantic status colours on a neutral base: done green, doing orange, blocked red and todo yellow each have deep ink, night bright, fill and soft roles; they are used only for status, across large circular icons, edges, progress, counts, legend, buttons, badges, attention and print. All four icons are the same filled circle, with different inner glyphs (check, play triangle, exclamation, centre dot); inner glyphs, labels, dashed todo outlines and blocked red background hatching keep state readable without colour.
- Earned completion check: a task earns its 16px green check only when it has at least one node and every node is 已完成 — Complete Mark on paper rows, Complete Mark on Dark inside the active ink row, with “，已完成” added to its accessible name; archived completed tasks keep the green tick. Fully complete groups get no visual tick; their “，全部完成” aria-label text and the unlocked 归档分组 item are the only cues.
- Default todo: seeded nodes, new nodes and new-task templates all begin at 待开始; the new-node dialog has no status selector and the four card buttons are the only status control.
- Two clocks on one strip: 创建 time above the rule and 更改 time below it; editing title, 备注, owner, planned date or the work-links text box only moves updatedAt and never either status time.
- Labelled 备注, not a notes system: one directly editable field labelled 备注 in the white card (stored in desc), auto-saved on blur; no add-note button, modal, timeline or list.
- Quiet card, one unnamed link box: the 前置节点 row and both visible hint lines (点击文字直接修改 · 失焦自动保存 / 仅保存在此浏览器) are gone from the detail card; below the metadata grid sits one unlabelled plain-text box (aria-label 工作链接或文字, placeholder 可粘贴工作链接或文字…) that auto-grows 60–180px, saves to node.links on blur/Tab, and never touches status clocks. Beneath it, a right-aligned footer-actions row holds the only quiet underlined 删除节点 action; save state is announced by an sr-only live region and toasts, not a visible line.
- Editable heading and print export: the group summary is an auto-growing unlabeled textarea under the title (aria-label 分组说明（可直接编辑）, maxlength 240), saved on blur/Enter to group.summary with a 分组说明已保存 toast, Shift+Enter for a newline and Esc to cancel. The 本周重点 line is removed. The top bar carries only 导出任务看板 PDF; it builds an A4-landscape print report from the current active group's active tasks and opens the browser print flow — copy-link and the avatar are gone.
- Two-way archive at the rail foot: each active task and group row opens a ⋯ action popover; completed tasks and completed non-last groups can be archived without a confirm, restored in one click, and permanently deleted only through the native confirm. At least one active group always remains, empty groups can be deleted but not archived, and archived rows (恢复 / 删除) sit below the tree until restored.
- Derived from what remains: 删除节点 removes only the selected node after a native confirm and strips its id from every remaining node's deps (no rewiring); the next node at the same index, else the previous, is selected, or none. A task can become a truthful 0-node task with 新建节点 while its green check, completion and archive eligibility disappear immediately.
- Fluid by default, asymmetric safe areas: left `clamp(12px, 1.95vw, 32px)` and right `clamp(10px, 1.4vw, 24px)` page gutters shared by main and the topbar, plus clamp()-driven rail, detail card, type, chart height and linear columns; desktop chart view stretches the star map to fill the remaining height and docks the linear strip at the workspace bottom, while 1160px stacks, 980px opens the drawer and 760px enters the mobile stage.
- Quiet craft: Noto Serif SC titles and numerals, Noto Sans SC interface, hairline rules, stepped radii, restrained neutral shadows, self-hosted fonts, mode-accurate local/shared copy and neutral connection chrome.

## Colors

The visual base remains paper white, ink and neutral grey. On top of it sits one semantic system of four status colour families, added at the owner's explicit request in round 9: done green, todo yellow, doing orange and blocked red. Each family has four roles: a deep ink for text and borders on light surfaces, a bright accent for icons and labels on the night plate, a fill for progress segments, and a soft tint for inactive status buttons and badges. These are the only hues in the system; they encode node status wherever it appears and are never decorative. In round 10 all four status icons share one large filled circle (r=10 in a 24×24 viewBox) and differentiate by a contrasting inner glyph; labels, inner-glyph shape, dashed todo borders and blocked background hatching still distinguish every status without relying on colour alone.

### Primary
- **Pure Ink** (`ink`): primary rail action, active rail task, headings, icons, the linear rule, global focus outline and toast fill. It is the default emphasis ink; a pressed status option uses its own status family ink.
- **Night** (`night`): shares its value with Pure Ink but names the dedicated star-plate surface and its shadow context. Coloured circular status icons read as status on it.
- **Ink Hover** (`ink-hover`): hover fill of the solid actions and the filled state of a star node being dragged.

### Neutral
- **Raised White** (`paper-raised`): rail, detail card, linear panel, list panel, print page, dialogs, dialog fields, linear markers and inverted text on ink.
- **Paper** (`paper`): workspace ground, the resting template cards and the translucent sticky top bar; the rail footer is transparent over the rail white rather than a filled box.
- **Soft Paper** (`paper-deep`): hover fill for quiet controls, the outline rail action and the enabled linear overflow arrows, the view-switch track and the checked template card.
- **Hairline** (`line`) and **Soft Hairline** (`line-soft`): structural rules (rail edge, panel outlines, overview top and bottom, table head, secondary action border, linear overflow buttons) versus inner dividers (the nav tree's left stem, metadata and field rules, list rows, dialog head and foot, the rail footer's top rule).
- **Strong Hairline** (`line-strong`): the outline 添加分组 rail action, the enabled linear overflow arrows, the hover border of the unnamed work-links box and the export button's border.
- **Body Ink** (`text`), **Secondary Ink** (`text-2`), **Quiet Ink** (`text-3`): default UI text and input values; summaries, descriptions, node names and the selected step's times; metadata, captions, placeholders, helper copy, resting time labels and dialog hints.
- **Night Paper** (`night-text`), **Night Muted** (`night-muted`) and **Night Rule** (`night-line`): node copy, resting node dates and the inner rules of the star plate.

### Status palette — the only hues
- **Done — green.** `status-done` is the deep green ink; `status-done-bright` is the bright green for the night plate; `status-done-fill` colours the done progress segment; `status-done-soft` is the pale green behind inactive done buttons and badges. The done status icon is a filled circle with a check glyph: the night disc is `status-done-bright` with a `#0b0b0b` check, and the paper disc is `status-done` with a white check. `complete-mark` is an alias of `status-done` and `complete-mark-on-dark` an alias of `status-done-bright`: both remain the separate green check beside a completed task in the rail and archive, not a circular status icon.
- **Todo — yellow.** `status-todo` is the deep yellow-ochre ink; `status-todo-bright` the bright yellow for night labels and the night todo circle; `status-todo-fill` the yellow progress fill; `status-todo-soft` the pale yellow behind inactive todo buttons, badges and the todo printer badge. The night todo circle is `status-todo-bright` with a `#3a2a00` centre dot; the paper circle is `#e0bd45` (the fill-token value) with a `#5e4000` dot.
- **Doing — orange.** `status-doing` is the deep orange ink; `status-doing-bright` the bright orange for night labels and the night circle; `status-doing-fill` the orange progress fill; `status-doing-soft` the pale orange behind inactive doing buttons and badges. Both discs carry a play-triangle glyph: `#0b0b0b` on the bright night disc and white on the deep paper disc.
- **Blocked — red.** `status-blocked` is the deep red ink; `status-blocked-bright` the bright red for night labels and the night circle; `status-blocked-fill` is declared as the fourth red role but is currently unused; `status-blocked-soft` is the pale red behind inactive blocked buttons and badges. Both discs carry an exclamation glyph: `#2a0808` on the bright night circle and white on the deep paper circle. The overview segment, blocked status/print badges and attention box keep the red hatch only as a background texture, not a diamond icon.

**Where the status roles apply.** On the overview, the four progress segments are yellow (todo), orange (doing), green (done) and a 135° red hatch (blocked); the four count labels use their deep status inks (需关注 is bolder and underlined), and their 21px desktop status icons use the paper palette (18px on mobile). On the night plate, every status icon is a filled circle r=10 with a bright fill and a dark inner glyph: bright green with a `#0b0b0b` check (done), bright orange with a dark play triangle (doing), bright red with a dark exclamation (blocked), bright yellow with a dark centre dot (todo). The map uses 28px icons (26px mobile), the legend 22px, and there is no orbit animation. Edges and their arrowheads use the same four bright families — solid green/orange, yellow 4 7-dash at .85, red 2 6-dash — while the selected active edge stays white at 2.1px with its soft white glow and flow dash. The legend labels use bright status inks; the rail completion check stays a separate green check, not a status circle.

**On paper surfaces.** Inactive status buttons use their soft tint with deep-status ink and a status-matched border; their 22px status circles use the paper palette — deep green with a white check, deep orange with a white play triangle, deep red with a white exclamation, yellow `#e0bd45` with a `#5e4000` dot. Pressed options become a solid deep-status fill with white text and a 22px night-tone circle with bright fill. Badges use the soft tint, deep-status text and border (todo dashed; blocked hatched in pale red as a background) with an 18px paper-tone status circle before the label. The blocked attention box keeps a 1px blocked-red border and a red hatch from `#fff9f8` to `status-blocked-soft`; its 22px grid column holds a 22px paper-tone blocked circle (red fill, white exclamation). Linear markers hold a 26px paper-tone status circle inside a 28px white disc: a todo marker is a `#e0bd45` circle with a `#5e4000` dot, not a dashed ring. On desktop list node links the status circle is 22px; the mobile list button's `.star-mark` rule is also 22px and grows its nested badge icon to 22px. The printed report repeats the soft-tint status pills with text labels (todo dashed, blocked red hatch) and a green `已完成` task tag; it draws no circular SVG status icons. Everything else — rail, headings, secondary controls, template cards, dialogs, menus, toast, muted copy — remains ink, paper and neutral grey; the four statuses are the only source of colour.

**One circle, four inner glyphs.** Round 10 replaces every status silhouette with the same large filled circle: one SVG `viewBox 0 0 24 24` with a base circle `r=10`. The high-contrast inner glyph is the only geometric difference — a 2.3px round-capped check path for done, a play triangle for doing, a 2.35px exclamation bar plus a 1.4px dot for blocked, and a 2.6px centre dot for todo. The legacy `starMark()` function and `.star-mark` class name remain, but the code draws circles: no outer four-point star, no hatched diamond, no dashed outer ring and no orbit pseudo-element. `.hatch-diamond`, `.alert-glyph` and the `star-orbit` animation are removed from the CSS. The separate four-point `#i-star4` brand mark still appears in the brand, rail group markers and detail task icon, and the completion check remains its own path; neither is a status icon. Colour, inner glyph, text label, dashed todo badges and blocked background hatching now carry the state; the outer silhouette alone does not. Sizes grew: map 28px (26px mobile), overview count 21px (18px mobile), legend 22px, status buttons 22px, linear 26px inside a 28px white disc, desktop list node link 22px, desktop list badges 18px (the mobile list button's `.star-mark` rule makes its nested badge icon 22px), attention 22px, mobile list node 22px. There is no status-icon motion now; the active edge still flows and selection still uses ink/white rings.

Mid-greys for rails, selection surfaces, chevrons, hairlines and hover washes are literal neutral shades rather than new hues; they are not all promoted to tokens. The active group header and selected list rows use a light neutral fill; the chevron is `#8d8d87` (ink when its group is active); the selected map node and dragging fill are darker. The literal `#c9c9c3` for the ⋯ glyph on the active ink row, `#a3a39d` for the 删除节点 underline and legend hint, and `#fbfbf8` for the rest/hover field fill are unchanged from earlier rounds. Status-adjacent blends are also literal: status-option borders `#d8c586 / #e3bc98 / #e4b4ae / #a9cdb8`, hatch alternates `#f5c7c0 / #f7cec8`, the attention hatch's `#fff9f8`, and the attention slash `#9a6d67`. Round 10 adds literal dark inner-glyph shades in `app.js`: `#2a0808` (blocked on night), `#3a2a00` (todo on night) and `#5e4000` (todo on paper); the circular fills reuse the status family colours, and `#e0bd45` repeats the todo-fill token value. They are reported in Known ceilings rather than promoted.

**Connection has no hue.** Shared mode adds no colour tokens. Its gate is a plain `paper` ground with a white card reusing the Paper sheet shadow; the retry borrows the ink/white export-button style; the card's focus-visible ring is a literal 3px `rgba(0,0,0,.16)`. The footer sync status is Quiet Ink (`text-3`) only: its 6px dot is solid when synced, pulses in opacity when connecting or saving, and is a hollow inset ring when offline or missing. Never use a status-family colour, green or red to encode connection state.

### Named Rules
**The Four-State Palette Rule.** Paper, ink and neutral grey remain the base for every surface, rule and non-status control. Hue is reserved for the four node statuses — done green, doing orange, blocked red, todo yellow — each used only through its deep ink, night bright, progress fill and soft tint roles. Never use a status colour decoratively, as a fifth state, or to recolour the base chrome. The completion-check greens are part of the done family, not a separate exception; inner glyph, label, dash and background hatch must always distinguish every state without colour.

**The One-Night-Sky Rule.** The star-map plate is the only large dark surface. The rail, linear panel, detail card, list and dialogs stay paper-white; dark is otherwise limited to buttons, active choices, the toast and the selected rail task.

**The Semantic Hatch Rule.** Repeating 135° diagonal gradients belong solely to 需关注 (attention) and are now red background textures: the blocked overview segment, the blocked status badge, the attention callout and the printed blocked badge. Never use hatching decoratively, for another state, or as an icon shape; the status icons themselves are plain filled circles with inner glyphs.

## Typography

**Display Font:** Noto Serif SC (with Songti SC, STSong, serif)
**Body Font:** Noto Sans SC (with Microsoft YaHei, PingFang SC, sans-serif)
**Label / Data Font:** Noto Sans SC for controls, fields and data. Noto Serif SC carries the group title, map task name, panel/list/dialog headings, the inline node title field, the headline completion percentage, the printed report's group/task headings and the shared-mode gate headline. Figures that update or align use tabular numerals; the large percentage uses tabular and lining figures. The ramp is fluid: 23 font-size declarations are clamp() values, and the remaining fixed steps belong to compact controls, dialogs, menus, archive rows, the work-links box, the export button, shared-gate copy, footer sync status and metadata. Print-only typography uses point units (24pt group title, 14pt task title, 8.5–10.5pt tables and 7.5–9pt helper lines).

**Character:** The Songti serif gives the group title, the editable node title, map and panel headings, dialog titles and the completion percentage the authority of an atlas title page, and now scales with the viewport instead of sitting at one size. The neutral sans keeps the rail tree, row-action popovers, archive rows, the unnamed work-links box, controls, metadata, the 备注 label and the two linear clocks plain and quick. Both families are self-hosted as base64 WOFF2 subsets in the generated font-face stylesheet (`font-weight: 100 900`, normal style, `font-display: swap`, SIL OFL 1.1), so the page needs no network font; characters outside the subset fall back to system Chinese serif or sans faces.

### Hierarchy
- **Display** (700, `clamp(29px, 2.5vw, 42px)` / 1.2, letter-spacing 0.01em): the selected group title (`h1`) beside its period pill; 36px at 1440, 42px at 1920, 29px at 1024; inside ≤760px it becomes `clamp(29px, 7.8vw, 32px)` (30.42px at 390). Balanced wrapping.
- **Headline — inline node title** (700, `clamp(23px, 1.95vw, 31px)` / 1.28, letter-spacing 0.005em): the editable node title field at the top of the detail card; 28.08px at 1440, 31px at 1920, 23px at 1024; inside ≤760px `clamp(24px, 6.8vw, 28px)`. Dialog titles are 26px / 1.3 (23px mobile), the list heading 23px / 1.35 (21px mobile), the detail empty-state heading 25px, and the mobile list task heading 16px.
- **Title — section and task headings** (700, `clamp(16px, 1.25vw, 20px)` / 1.35): the 线性进度 heading, 18px at 1440; 16px on mobile. The map task name is serif `clamp(15px, 1.2vw, 19px)` / 1.4 (17.28px at 1440, 15px mobile, truncated to one line), and task headings inside the desktop table and mobile stacked list are serif 16px / 1.45. The rail brand name is serif `clamp(23px, 1.8vw, 27px)` / 700 / 0.04em with a `clamp(32px, 2.7vw, 38px)` mark; the mobile brand is 19px / 700 / 0.03em.
- **Headline numeral** (700, `clamp(25px, 2.1vw, 36px)` / 1.1, letter-spacing −0.01em): the overview completion percentage, 30.24px at 1440 and 36px at 1920, with a `clamp(60px, 5.3vw, 82px)` minimum width so the bar beside it does not shift. Inside ≤760px it becomes `clamp(27px, 7.4vw, 31px)` with a `clamp(62px, 17vw, 72px)` minimum. Uses `tabular-nums lining-nums`.
- **Gate and connection** (serif 700, `clamp(27px, 3vw, 36px)` / 1.25, letter-spacing 0.01em; 28px at ≤760px): the shared-mode gate's single h1, 36px at 1440×900 and 28px at 390×844; its brand is a 19px star with 12px / 600 / 0.04em Quiet Ink, body 14px / 1.75 Secondary Ink (max 34ch), note 12px / 1.7 Quiet Ink. Footer `#syncStatus` inherits 11px / 1.7 Quiet Ink (10.5px mobile) with tabular numerals.
- **Body** (400, 14px / 1.6): app default. The group summary textarea is `clamp(12.5px, 0.95vw, 14px)` / 1.6, capped at 70ch; the editable 备注 textarea `clamp(12px, 0.9vw, 13.5px)` / 1.66 (12.5px inside ≤760px); the unnamed work-links textarea 12px / 1.65 (400); dialog field values 13px / 1.5; table text 12px.
- **Node and action** (600, 13px / 1.38, letter-spacing 0.01em): star-map node names, truncated at 121px (108px mobile). Rail actions are `clamp(12px, 0.86vw, 13px)` / 600 / 1.2 with a 15px plus icon and 6px gap, stacked full width at `clamp(35px, 4vh, 40px)` tall. The topbar export button is 12px / 600 / 1.4 (11.5px mobile) with a 16px download icon. New-node buttons are 12px / 500 / 1.4 with a 15px icon (11.5px mobile). Nav tasks are `clamp(12px, 0.9vw, 13px)` / 500 / 1.5 (600 when current); group names `clamp(13px, 0.96vw, 14px)` / 600–700 / 1.4. Dialog buttons are 13px / 600 / 1. Quick-status options are `clamp(11px, 0.82vw, 12px)` / 500 / 1.3 (600 when pressed; 11px mobile). Linear labels are `clamp(11.5px, 0.9vw, 13px)` / 600 / 18px (12px mobile). The two linear time labels are `clamp(9px, 0.76vw, 10.5px)` / 400 / 15px, tabular, 10px inside ≤760px. List node links are 12.5px / 600 / 1.5; mobile list titles 12.5px / 600 / 1.5.
- **Label** (600, 12px / 1.45): dialog labels and template legends. The 备注 label is 10.5px / 600 / 1.5 with 0.04em tracking. Status badges 10.5px / 600 / 1.5; map task count 11px (10.5px mobile) and linear count 11px; overview counts `clamp(16px, 1.3vw, 20px)` / 600 (16px mobile) with labels `clamp(11px, 0.84vw, 12px)` (11.5px ≤1120px, 11px mobile); rail section head `clamp(10.5px, 0.78vw, 11.5px)` / 500 / 0.08em; template titles 12.5px / 600; field errors 11.5px / 600; form errors 12px / 500; toast 12px / 1.55; rail demo title 11px / 600, rail reset 11.5px. Rail action-menu items are 12.5px / 500 / 1.45 with 10.5px helper hints and 10px 任务 / 分组 head labels; the archive head is `clamp(10.5px, 0.78vw, 11.5px)` / 500 / 0.06em, archive names are `clamp(11.5px, 0.86vw, 12.5px)` / 500 / 1.45 and their 恢复 / 删除 actions 10.5px / 1.4.
- **Meta** (400, 10–11.5px): node dates 10.5px tabular (10px mobile), brand caption 10px / 0.12em, plate labels 10.5px / 0.13em (10px mobile), status-updated row 10.5px tabular, detail metadata labels 10.5px / 0.03em, the footer-actions row 10.5px / 1.5, table headers 10.5px / 500, legend labels 11px and legend hint 10.5px, footer 11px (10.5px mobile), rail demo caption 10.5px / 1.55. Round 6 adds rail-menu head labels at 10px / 0.06em, menu hints and notes at 10.5px / 1.45–1.55, archive metadata at 10px / 1.45 and the 已归档 count at `clamp(10.5px, 0.78vw, 11.5px)` tabular. Round 7 adds the 10.5px / 1.5 underlined 删除节点 text action and 11.5px empty-task row copy in the desktop and mobile lists; it now sits in the right-aligned footer-actions row below the work-links box. Round 8 adds the unnamed work-links textarea at 12px / 1.65 (400, placeholder Quiet Ink). The linear time labels sit below this band at 9–10.5px (10px at ≤760px); see Known ceilings — this is a comfort limit, not a target.
- **Casing and tracking.** No `text-transform` or small caps. Letter-spacing is reserved for small captions (plate label 0.13em, brand caption 0.12em, rail section head 0.08em, 备注 label 0.04em), the brand and group title (0.04em / 0.01em), the inline title (0.005em), the node title (0.01em), and small labels (0.02–0.03em).

### Named Rules
**The Serif-Summits Rule.** Noto Serif SC is reserved for the brand, the group title, the map task title, panel, list, dialog and empty-state headings, the inline node title field, the headline completion percentage, the printed report's group/task headings and the shared-mode gate's single headline. Controls, other fields, labels, metadata, the 备注 label and list data use Noto Sans SC.

**The Tabular-Figure Rule.** Figures that change or align in place — the overview percentage and counts, the rail group total, the 已归档 count, completion counts, node dates, both linear timestamps, updated times, status-updated timestamps and the shared footer's synced HH:mm — use tabular numerals; the large percentage uses both tabular and lining figures.

## Layout

**Frame.** A two-part app shell: a white sticky rail (100vh) on the left whose width is `clamp(216px, 17vw, 280px)` — 244.8px at 1440, 280px at 1920, 217.6px at 1280 and 216px at 1161–1270 — with a 1px right hairline and fluid padding `clamp(18px, 2.6vh, 24px) clamp(12px, 1.2vw, 18px) clamp(12px, 2vh, 18px)` (17.28px horizontal at 1440, 12px at the narrow end). The flexible shell sits on the right with `min-height: 100vh` and a column flex layout. A sticky top bar of height `clamp(54px, 6.6vh, 62px)` (59.4px at 1440×900), padding `0 var(--page-gutter-right) 0 var(--page-gutter-left)` and gap `clamp(8px, 1vw, 14px)` holds the breadcrumb 当前分组 / group name and, right-aligned, the only action 导出任务看板 PDF (download icon, outline button) over 94% paper with a 12px blur and a hairline bottom. The old 复制演示链接 action and round avatar are removed. `main` is full width with **no max-width**, grows (`flex: 1 1 auto`), lays out as a column (`display: flex; flex-direction: column`) and uses vertical padding `clamp(8px, 1.15vh, 12px)` / `clamp(8px, 1.25vh, 14px)`. Its horizontal padding comes from two separate tokens: left `var(--page-gutter-left)` = `clamp(12px, 1.95vw, 32px)` and right `var(--page-gutter-right)` = `clamp(10px, 1.4vw, 24px)` — 28.08px / 20.16px at 1440, 32px / 24px at 1920, 24.96px / 17.92px at 1280, 19.968px / 14.336px at 1024 and 12px / 10px at 390. The top bar uses the same two variables, so topbar content and main content align at both edges. The initial chart view fits exactly in 900px at 1440×900, in 1080px at 1920×1080 and in 800px at 1280×800.

**Page anatomy.** The page head pairs the title block — serif fluid `h1`, period pill, an editable auto-growing summary textarea (no visible label) — with only the 星图 / 清单 view switch. There are no creation buttons here; the old 本周重点 line is gone and the stage gains its height. The overview strip spans the width in `minmax(0, 1.15fr) auto` with a `clamp(14px, 1.8vw, 26px)` gap and hairline top and bottom: title, sample tag, completed fraction, updated time and the fluid percentage sit above a fluid-height four-state segmented track (`clamp(8px, 0.72vw, 10px)`); four star-plus-number status counts sit on the right with a `clamp(10px, 1.5vw, 22px)` gap. The workspace is a two-column grid `minmax(0, 1fr) var(--detail-w)` with areas `"map detail" "linear linear"`, rows `minmax(min-content, 1fr) auto`, `flex: 1 1 auto` and `align-content: stretch`, a row gap `clamp(10px, 1.5vh, 18px)` and a column gap `clamp(12px, 1.35vw, 22px)`. The detail column width token is `clamp(304px, 25vw, 388px)` — 360px at 1440, 320px at 1280, 388px at 1920. The star plate and the editable card share the flexible first row, both stretching to its height; the linear-progress panel is the auto-height last row spanning both columns and bottom-flush with the workspace, directly above the footer. In list view the grid drops to the single area row `"map detail"` with `grid-template-rows: auto; align-items: start; align-content: start`, and the linear panel is hidden, so the list and the card keep their intrinsic heights instead of stretching. A task with zero nodes keeps the flexible desktop chart first row but hides the linear panel entirely; at 1440×900 the first row grows to 612.6px, with the map header 47.7px and the centered `.list-empty` filling the remaining 562.9px. The detail card stretches with that row; the message itself centers vertically and the page still fits in 900px.

**Shared gate overlay.** Shared mode adds one full-viewport fixed surface above everything: `#sharedGate` at `z-index: 200`, inset 0, plain paper, CSS grid centering, `overflow:auto` and padding `clamp(18px, 4vw, 48px)`. Its `.shared-gate-card` is `min(500px, 100%)` wide with padding `clamp(24px, 4vw, 42px)`, 1px Hairline border, 18px panel radius (16px ≤760), white fill and the existing Paper sheet shadow. For the offline copy it measures 500×345.4px at 1440×900 (42px padding, top 277) and 354×317.1px at 390×844 (24px padding, top 263); the h1 is 36px vs 28px. The underlying long page keeps its usual height and scroll (1,756px at 390×844); the fixed gate does not reflow the app, which is made inert beneath it. Content flows brand → h1 (margin 24px 0 9px) → body (34ch max) → optional retry (margin-top 22px) → note (24px top margin, 13px top padding, 1px Soft Hairline top). A card `:focus-visible` adds a 3px `rgba(0,0,0,.16)` ring to its existing shadow. This is an overlay, not a new column or breakpoint; all app layout measurements are unchanged.

**Spacing rhythm.** The frontmatter spacing scale carries the recurring fixed increments (4–32px) plus the six fluid dimension tokens: `page-gutter-left`, `page-gutter-right`, `rail-w`, `detail-w`, `chart-min-h` and `linear-step-min`. Clusters tighten to 4–10px, blocks separate at 12–20px and sections at 24–32px; odd internal values stay inside component specs. Inset space is fluid too: panel padding is `clamp(8px, 1.2vh, 12px) clamp(12px, 1.4vw, 20px) clamp(7px, 1vh, 10px)` for the linear panel and `clamp(14px, 1.3vw, 19px)` all round (bottom `clamp(12px, 1.1vw, 16px)`) for the detail card; the rail's head, action block and footer use clamp() paddings. Vertical rhythm compacts fluidly with height: main padding-block is `clamp(8px, 1.15vh, 12px)` / `clamp(8px, 1.25vh, 14px)`, the page head sits `clamp(7px, 0.9vh, 10px)` above the overview, the overview uses `clamp(5px, 0.75vh, 7px)` top / `clamp(6px, 0.95vh, 9px)` bottom padding with a `clamp(8px, 1.1vh, 12px)` bottom margin, the workspace row gap is `clamp(10px, 1.5vh, 18px)` and the footer's top padding is `clamp(7px, 1vh, 12px)` (16px on mobile). At 1440×900 those resolve to 10.35px / 11.25px main padding, 8.1px head gap, 6.75px / 8.55px overview padding, 9.9px overview bottom margin, 13.5px row gap and 9px footer padding. The chart stage's minimum height is `var(--chart-min-h)` = `clamp(296px, 34vh, 430px)`; it also grows with the flexible first row, resolving to 381.8px at 1440×900, 523.8px at 1920×1080, 370.6px at 1600×900, 314.9px at 1280×800 and 296px at 1366×768 (where the viewport is too short and the page scrolls to 785px). The plate header is `clamp(44px, 5.3vh, 52px)` tall and the legend at least 40px. The detail card's unnamed work-links box has a 60px minimum height (auto-growing to 180px); that 60px minimum is what keeps 1280×800 and 1440×900 at their exact fits.

**Responsive ladder (max-width media queries):**
- **1160px** — the workspace stacks into one column with areas `"map" "linear" "detail"` (map → linear → detail) and resets the vertical fill (`flex: 0 0 auto; grid-template-rows: auto; align-content: start`); list view keeps `"map" "detail"`. The chart stage releases its flexible sizing (`flex: none; aspect-ratio: 920 / 520; min-height: 0`). 1280×800 and 1440×900 remain two-column; 1160 and below stack as a natural-height flow. Selecting a node in the stacked layout focuses the detail card and scrolls it into view.
- **1120px** — overview gap 18px and count gap 16px tighten, count labels drop to 11.5px and the legend hint is hidden.
- **980px** — the rail becomes a fixed off-canvas drawer: the width token is overridden to `clamp(260px, 76vw, 320px)`, `translateX(-103%)` to `0` over 0.28s, visibility toggled, 100dvh, top padding `clamp(16px, 2.4vh, 22px)`, z-index 60, shadow `22px 0 60px rgba(0,0,0,.2)`. A `rgba(0,0,0,.45)` scrim sits beneath it; a 36px menu button and the mobile brand appear. The drawer keeps the same stacked actions, section head, chevrons and footer. Top bar and main keep their fluid gutters (no fixed 22px inline step). Opening the drawer makes the shell inert; choosing a group or task closes it, returns focus to the menu button, and resets the page scroll with `window.scrollTo(0, 0)` so the new map begins below the sticky top bar instead of inheriting the old scroll offset (the round-8 mobile drag regression fix).
- **760px** — mobile composition: 56px top bar with `padding: 0 var(--page-gutter-right) 0 var(--page-gutter-left)` (12px left / 10px right at 390), breadcrumb hidden; the export button keeps its label visible (11.5px, 6px 9px padding, 5px gap); `main` padding `12px var(--page-gutter-right) 18px var(--page-gutter-left)`; page head stacked, `h1` `clamp(29px, 7.8vw, 32px)`, the summary textarea 13px; overview single-column with a four-column count grid, counts 16px / labels 11px, percentage `clamp(27px, 7.4vw, 31px)`; 13px workspace gap; 16px panel radii. The star stage height becomes `130 + 82 × max(0, nodes − 1)` px (704px for the 8-node demo) and unpositioned nodes follow a two-column serpentine: even nodes at x=82, odd at x=278, top at `74 + 82i` within a 360px-wide reference; saved positions use normalized ratios. The linear strip stays one horizontal line: panel padding 10px 12px 9px, heading 16px, label 12px, both times 10px, 118px minimum columns, auto-centred selection and overflow arrows only when it overflows. The table is replaced by the stacked mobile list; the inline title is `clamp(24px, 6.8vw, 28px)`, 备注 12.5px, quick-status options 11px at 35px minimum height, meta date 11px; dialogs go to 92dvh with a 17px radius and single-column form rows; the toast moves to 14px from the bottom. In shared mode this breakpoint also turns the gate card to 16px radius, its h1 to 28px and its padding to 18px each side (354px card at 390), and the footer sync status inherits the 10.5px footer size.
- **380px** — tightest density: top-bar gap 3px, new-node padding 6px 8px, 148px node cap, rail-action gap 5px, meta gap 8px 9px and 10.5px date text.

**Minimum widths and scrolling.** The star plate never scrolls horizontally: nodes are positioned as percentages of a 920×520 desktop coordinate space or of the mobile stage, and dragging clamps them inside the stage. The linear strip is the only horizontal scroller in chart view; its columns are `minmax(var(--linear-step-min), 1fr)` with `--linear-step-min: clamp(118px, 9.3vw, 148px)` and a minimum track width of `steps ×` that value. Its header reveals two 24px outlined arrow buttons only when the strip actually overflows; those arrows scroll only the strip by `max(160px, 70% of its visible width)` per click, disabling at their respective ends. The selected step is auto-centred inside the strip's own scrollport on render and on every selection change (clamped to the ends) without moving the page; when the strip fits, nothing scrolls and the arrows stay hidden. With the asymmetric gutters and this column minimum, all eight demo columns fit without arrows at 1920, 1600, 1440, 1366 and 1280 (measured steps 192.25, 153.55, 137.6, 130.5 and 122.2px) and down to 1240px; they first overflow at 1230px (track 948px vs 936px scroller) and at 1161px show 948px vs 872px. From the ≤1160px stack through the mobile layouts the strip still overflows without clipping any time labels: 948px vs 743px at 1024×900 and 948px vs 342px at 390×844. The desktop table (minimum width 440px) sits in its own `overflow-x: auto` wrapper and is hidden at ≤760px. The rail itself never scrolls: the group tree is the rail's internal vertical scroller (`flex: 1 1 auto; min-height: 0; overflow-y: auto`), keeping the two actions, heading, mode notice and reset (when shown) available while a long roster scrolls. Vertical sizing follows the same stretch rule: the desktop chart view fills at least 100vh, with the star stage stretching to 381.8px at 1440×900 and 523.8px at 1920×1080; 1280×800 and 1600×900 also fit exactly (800px and 900px tall), while 1366×768 needs 785px and scrolls naturally with the stage held at its 296px floor. Below 1160px the reset flow keeps natural heights and scrolls (1363px at 1160×900, 1309px at 1024×900, 1756px at 390×844 and 1813px at 320×720; the detail card is 363.88px and 378.36px at the last two). Measured layouts stay free of page-level horizontal overflow from 320px through 1920px; at 280px the four-column overview count row protrudes 7px (scrollWidth 287; the final 待开始 label's right edge is ≈286.5px) — see Known ceilings. The unnamed work-links box (60px minimum, auto-growing to 180px) is what makes the stacked and mobile pages taller; its 60px minimum keeps 1280×800 at exactly 800px and 1440×900 at exactly 900px.

### Named Rules
**The Plate-and-Card Rule.** On desktop chart view the first grid row is the flexible star plate beside the fluid detail card (`clamp(304px, 25vw, 388px)`, 360px at 1440) with a `clamp(12px, 1.35vw, 22px)` gutter, and both panels stretch to that row's height; the white linear panel spans both columns as the auto-height last row, bottom-flush with the workspace. List view hides the linear panel and keeps both panels start-aligned at their intrinsic height.

**The Stacking Ladder Rule.** The layout changes in a fixed order: 1160px stacks the workspace as star plate → linear panel → detail card (or list → detail in list view) and resets the vertical stretch to natural heights; 980px turns the rail into an off-canvas drawer; 760px redraws the plate as a narrow serpentine, scrolls the linear strip inside its own panel and swaps the table for a stacked list; 380px tightens density. Never jump directly from desktop to mobile.

**The Stretch-and-Dock Rule.** On desktop chart view the atlas fills the viewport vertically: the shell is at least 100vh, main is a column flex container, and the workspace grid takes the remaining height with rows `minmax(min-content, 1fr) auto`, so the star stage stretches above its `clamp(296px, 34vh, 430px)` minimum and the linear panel stays docked as the bottom row, flush with the workspace and directly above the footer. List view and the ≤1160px single-column flow reset to intrinsic row heights — never stretch a list or stacked mobile/tablet layout.

**The Asymmetric-Gutter Rule.** The page's safe area is two clamp()-driven gutters, wider on the left: `--page-gutter-left: clamp(12px, 1.95vw, 32px)` and `--page-gutter-right: clamp(10px, 1.4vw, 24px)` — 28.08 / 20.16px at 1440, 32 / 24px at 1920, 24.96 / 17.92px at 1280, 19.968 / 14.336px at 1024, 12 / 10px at 390. main and the sticky topbar both use them so content edges and topbar align; the rail adds its own horizontal padding `clamp(12px, 1.2vw, 18px)` and there is no max-width cap. Rail width, detail width, display type, chart minimum height and linear column minimum (`clamp(118px, 9.3vw, 148px)`) keep their viewport-clamped bounds; the 1160px stack is the only structural step before the 980px drawer and the 760px mobile stage. Never reintroduce symmetric 2.6px gutters, wide fixed page margins or a frozen one-pixel layout.

## Elevation & Depth

The system is tonal first: paper is the ground, raised white is the sheet, and the star plate is the single recessed dark field. Depth is finished with restrained, mostly negative-spread neutral-black shadows; there are no coloured glows, decorative gradients or hard offset block shadows. Translucent blur is limited to the sticky top bar (12px) and the native dialog backdrop (3px over `rgba(0,0,0,.48)`). On the plate, atmosphere is pure line and stipple: four curved grid strokes at 0.07 white, three concentric orbit rings at 0.085, 54 seeded star dots (seed 20261221, opacity 0.18–0.56) and two crosshair ticks. The chart fades/wipes in once per session; the active-edge flow and selection halo live only where interaction or state needs them. Inline fields are borderless at rest and reveal a thin neutral border on hover plus an ink border and a soft 3px neutral focus ring; the selected linear marker uses a two-step white-then-ink ring rather than a shadow. Rounds 4 and 5 added no shadow or blur values; round 6 adds exactly one: the fixed task/group action popover uses a soft two-layer neutral-black shadow over the rail (`0 18px 36px -18px rgba(0, 0, 0, .32), 0 2px 5px rgba(0, 0, 0, .06)`) with a 1px Strong Hairline border. The rail footer is flat over paper with only a top hairline, the time labels, 备注 label and chevrons are typographic/glyph elements rather than lifted surfaces, the green completion check is flat ink colour on its row, and the taller star plate with its bottom-docked linear strip is sized by flex and grid, not elevation — the stretched plate stays the single flat night sheet, and the linear panel remains a flat white sheet with its paper-sheet shadow resting at the workspace bottom above the footer. Round 7 adds no shadow or blur: the 删除节点 action is an underlined text button inside the existing footer, not a raised control. Round 8 adds no shadow or blur value: the unnamed work-links textarea borrows the same 1px Hairline border and 3px neutral focus ring as the other fields; its auto-grown content is layout, not elevation. Round 11 adds no shadow or blur token: the shared gate reuses the Paper sheet shadow on a white card over flat paper (no scrim or blur), with a 3px `rgba(0,0,0,.16)` focus-visible ring; the gate surface is z-index 200 above the app, and the sync status is flat text.

### Shadow Vocabulary
- **Paper sheet** (`0 20px 42px -36px rgba(0, 0, 0, .24), 0 2px 3px rgba(0, 0, 0, .04)`): detail card, linear panel, list panel and the shared gate card resting on paper.
- **Star plate** (`0 24px 42px -32px rgba(0, 0, 0, .42), 0 2px 4px rgba(0, 0, 0, .08)`): the night star-map panel.
- **Dialog** (`0 36px 85px -25px rgba(0, 0, 0, .46), 0 4px 12px rgba(0, 0, 0, .08)`): native sheet dialogs over the scrim.
- **Primary action** (`0 7px 14px -10px rgba(0, 0, 0, .55)`): black primary dialog buttons.
- **View switch pressed** (`0 1px 4px rgba(0, 0, 0, .12)`): the active white view-switch segment.
- **Selected node** (`0 13px 25px -14px rgba(0, 0, 0, .9), 0 0 0 4px rgba(255, 255, 255, .09)`): selected star-map node; the zero-offset ring is a neutral selection halo.
- **Dragging node** (`0 18px 34px rgba(0, 0, 0, .65)`): the node lifted under the pointer.
- **Selected linear marker** (`0 0 0 2px #ffffff, 0 0 0 4px #0b0b0b`): the white knockout plus ink outer ring on the selected node in the linear strip.
- **Toast** (`0 15px 34px -14px rgba(0, 0, 0, .55)`): floating feedback pill.
- **Rail drawer** (`22px 0 60px rgba(0, 0, 0, .2)`): the narrow-screen rail drawer over the scrim.
- **Nav menu** (`0 18px 36px -18px rgba(0, 0, 0, .32), 0 2px 5px rgba(0, 0, 0, .06)`): the fixed task/group action popover floating above the rail.

### Named Rules
**The Paper-First Depth Rule.** Surfaces are flat sheets separated first by tone and 1px hairlines; soft neutral shadows lift only panels, the shared gate card, dialogs, the task/group action popover, the toast, the mobile drawer and the selected or dragged node. The shared gate is an opaque sheet on paper, not a dimmed modal scrim. No coloured glow, decorative gradient or hard offset shadow enters the system.

## Shapes

Corners are soft and stepped by role: panels 18px (16px at ≤760px), dialogs 20px (17px mobile), the action popover 12px, dialog fields and buttons plus the work-links textarea 10px, rail group rows 9px, task-row wrappers and archive rows 8px, view-switch buttons and status options 8px, the inner task button, 备注/title fields and menu items 7px, inline metadata fields, the ⋯ trigger and linear overflow buttons 6px, the archive 恢复 / 删除 actions 5px, star-map nodes 11px, template cards 11px, and 999px pills for badges, the period tag, the sample tag, the desktop toast and the progress segments. The view switch is an 11px track around 8px buttons and the mobile toast is 14px. The rail footer is no longer a boxed card: it is a plain row above a 1px top hairline with no radius, background fill or shadow. Round 7 adds no radius step: the only new rounding is the 删除节点 text action's 2px focus-visible radius; at rest it is a plain underlined inline text button with 0 padding, 0 border and transparent background. Round 8 adds no new radius: the unnamed work-links textarea uses the existing 10px control step, while its `.detail-footer-actions` row contributes only a min-height of 20px and no corner, border or fill of its own. Round 10 adds no radius token: the status icons and linear markers are true circles (SVG circles; `border-radius: 50%` on the disc), not rounded squares. Round 11 adds no corner token: the shared gate reuses the 18px panel radius (16px ≤760), its retry the 9px export-button radius, the sync dot is a 6px true circle (`border-radius: 50%`), and its focus ring is a 3px shadow.

The status icon — drawn by `starMark()` from the `STAR_PALETTES` table and carrying the legacy `.star-mark` class — is now one filled circle in all four states, drawn on a 24×24 viewBox as `<circle cx="12" cy="12" r="10">`. Only the contrasting inner glyph differs: done is a 2.3px round-capped check (`m7.4 12.3 3 3 6-6.3`) in the glyph colour; doing is a play triangle (`M9.8 7.5 16.6 12l-6.8 4.5Z`, stroke 1.1, round join); blocked is a round-capped exclamation bar (`M12 6.6v6.8`, stroke 2.35, round cap) plus a dot (`cx="12" cy="16.9" r="1.4"`); todo is a centred dot (`r="2.6"`). Night discs use the bright fills `#70df9c / #ffb069 / #ff9292 / #f1d36b` with glyph colours `#0b0b0b / #0b0b0b / #2a0808 / #3a2a00`; paper discs use the deep fills `#1a7f47 / #a8450a / #b42318 / #e0bd45` with glyph colours `#ffffff / #ffffff / #ffffff / #5e4000`. There is no outer four-point star, hatched diamond, dashed outer ring or orbit pseudo-element; `.hatch-diamond`, `.alert-glyph`, `.star-mark.status-doing::after` and `@keyframes star-orbit` are gone. Red diagonal hatching survives only as a background texture (blocked progress, status badges, attention box, printed badge). The separate four-point star (`#i-star4`) still brands the rail and detail task icon and marks groups; those are chrome, not status. Each group header ends in a 13px down-chevron on the 24×24 icon grid (stroke 1.8, round caps and joins) inside a 14px box. The ⋯ more glyph (three filled circles of radius 1.7 at x = 5, 12 and 19) renders at 16px inside a 26px square button, and the completion check (`m5.5 12.5 4.3 4.3L18.8 6.8`, stroke 2.2, round caps and joins) renders at 15px inside the 16px rail check and 13px inside the 14px archived check. Icons are one authored inline SVG set; no emoji, icon fonts or external images are used.

Borders are 1px throughout: neutral hairlines on paper and translucent light hairlines on night. No persistent `clip-path` remains: the chart reveal uses a temporary inset clip-path only in its keyframe. Repeating gradients are the four blocked (需关注) background hatches: the blocked overview segment, the blocked status badge, the attention callout and the printed blocked status pill. They are never icon fills. The linear strip's geometry is a 2px ink rule at 53px from the track top running between the first and last marker centres (28px white discs holding 26px paper-tone circular status icons; marker margin-top 5px; the rule sits at label 18px + creation line 16px + margin 5px + radius 14px). Each step stacks an 18px label line, a 15px creation-time line above the rule, and a 15px status-time line below it. Columns are at least `clamp(118px, 9.3vw, 148px)` wide.

Shared mode adds no new shape vocabulary: the gate card is a panel-radius sheet, the 19px `#i-star4` brand star and 6px sync dot are the only new small circles, the retry reuses the export outline, and the gate/card focus ring is a box-shadow. The 6px dot is a filled Quiet Ink circle for synced, a pulsing filled circle for connecting/saving, and a transparent circle with a 1px inset Quiet Ink ring for offline/missing.

### Named Rules
**The Nested-Radius Rule.** Outer surfaces carry the larger radius (panel 18px, dialog 20px); controls inside step down to 10px, compact buttons and rows to 8–9px and inline fields to 6–7px. A control never carries a larger radius than its container; tags and badges use the full 999px pill.

**The Four-Circle Rule.** All four status icons share one filled circular silhouette (`circle r=10` in a 24×24 viewBox) and never revert to differently shaped outer glyphs. Separation lives inside and beside the disc: done has a check, doing a play triangle, blocked an exclamation, todo a centre dot, each in the high-contrast glyph colour; the text label, todo's dashed badge border and blocked background hatching reinforce it. Keep the icons large — map 28px, legend 22px, overview counts 21px, status buttons 22px, linear 26px in a 28px disc, desktop list links 22px, desktop badges 18px, attention 22px; mobile map 26px, counts 18px and list nodes 22px (the mobile list button's `.star-mark` rule also sets its nested badge icon to 22px). The outer circle is never replaced by a star polygon, diamond hatch, dashed ring or orbit; the legacy `starMark()` / `.star-mark` names refer to this circular status icon.

## Components

### Buttons, rail actions, overflow arrows and view switch
- **Shape and type:** Dialog action buttons are inline-flex, centred, 6px gap to a 17px icon, 10px radius, min-height 38px, 0 14px padding, 13px / 600 sans on a 1 line-height. Global `:focus-visible` is a 2px black outline at 3px offset (white inside the night plate); pressed controls keep their own corner radius. In the dialogs, buttons sit in the footer with a min-width of 84px.
- **Primary:** Pure Ink fill and border with white text and the primary-action shadow. Hover shifts to Ink Hover; active translates down 1px. In this build the solid primary style is used only for the submit actions of the three create dialogs (创建任务 / 创建节点 / 创建分组).
- **Ghost:** white fill, 1px `#bdbdb7` border, Body Ink label; hover fills with Soft Paper and strengthens the border to `#9f9f98`. It is the 取消 button in every dialog footer.
- **Rail action pair:** two full-width buttons stacked in a single column with a 6px gap (5px at ≤380px), now the first block inside the rail navigation, before the 任务分组 heading. Each button is left-aligned (`justify-content: flex-start`) with a 15px plus and a 6px gap, `clamp(35px, 4vh, 40px)` tall (36px at 1440×900), 0 12px padding, 9px radius, 1px border and a `clamp(12px, 0.86vw, 13px)` / 600 / 1.2 label. 新建任务 is the solid ink primary (hover Ink Hover); 添加分组 is the outline secondary (white fill, 1px Hairline border, hover Soft Paper with a Strong Hairline border). They are the only 新建任务 / 添加分组 entries in the page.
- **New-node button:** 新建节点 sits at the right of the map header or list header. On night it is transparent with a 1px 55%-white border, 9px radius, 7px 10px padding, 12px / 500 white text and a 15px plus; hover inverts to white fill with ink text. On the white list panel it is ink-on-white with a `#b7b7b1` border and inverts to white-on-ink on hover. At ≤760px the padding becomes 6px 9px and the label 11.5px.
- **View switch:** Soft Paper track, 1px Hairline border, 11px radius, 3px padding and 2px gap; native buttons with 17px icons, 8px radius, 32px min-height (31px mobile), 5px 10px padding, 12.5px / 500 Quiet Ink. Hover turns ink; the `aria-pressed="true"` segment becomes white with ink text, 600 weight and the small pressed shadow. It switches only between 星图 and 清单 — never between roles.
- **Quiet controls:** Dialog close buttons are 34px squares, 9px radius, transparent with a Soft Paper + Hairline hover. 恢复演示数据 in the rail (hidden in shared mode) is a compact transparent text button with a 15px icon (11.5px, 5px 8px padding, 8px radius, −4px left margin). The mobile menu button is a 36px square with a white fill, Hairline border and Soft Paper hover. The linear overflow arrows are 24px square outlined icon buttons: white fill, 1px Hairline border, 6px radius, ink 14px chevrons and a 4px gap; enabled hover fills Soft Paper with a Strong Hairline border, disabled drops to 30% opacity with the default cursor, and the standard ink focus outline applies.

### Rail and navigation tree
- **Rail shell:** white, width `clamp(216px, 17vw, 280px)` (244.8px at 1440, 280px at 1920), sticky at 100vh, fluid padding `clamp(18px, 2.6vh, 24px) clamp(12px, 1.2vw, 18px) clamp(12px, 2vh, 18px)` (17.28px horizontal at 1440), a 1px Hairline right edge and hidden outer overflow. The head has 2px 4px `clamp(14px, 2.1vh, 20px)` padding and pairs a `clamp(32px, 2.7vw, 38px)` ink star-in-orbit mark with the `clamp(23px, 1.8vw, 27px)` serif name 星图 and a 10px / 0.12em caption 工作进展看板. The rail navigation is a flex column: **stacked action pair → 任务分组 head → scrolling tree**, with the compact demo footer pinned below.
- **Section head:** 任务分组 at `clamp(10.5px, 0.78vw, 11.5px)` / 500 Quiet Ink with 0.08em tracking and a tabular total (3 组) on the right; 0 6px 7px padding, 10px gap.
- **Tree:** always expanded; there is no collapse control or behaviour. Each group header is now a two-part flex row: the select button is a 3-column grid — 17px star mark, flexible name, 14px chevron column — with a 7px gap and 7px 2px 7px 8px padding, followed by a 26px ⋯ action button; the flex wrapper owns the 9px radius and the hover Soft Paper / active `#efefeb` fill. The star glyph is 16px in `#7f7f7a` and goes ink when the group is active; the name is `clamp(13px, 0.96vw, 14px)` / 600 (700 when active) and truncates with ellipsis; the chevron is a 13px down-chevron in `#8d8d87` (ink when active) and is aria-hidden. Groups are separated by 7px. Under every group, the task list is indented 16px with 8px left padding, a 1px Soft Hairline left stem and a 1px gap. Each task is a flex row: an 8px-radius wrapper owns the 1px transparent border, Soft Paper hover and the active ink fill and border; inside it, the task button is a flex line with a 4px gap, 7px radius, 5px 2px 5px 9px padding, `clamp(12px, 0.9vw, 13px)` / 500 / 1.5 text and an ellipsis name span, followed by the 26px ⋯ button across a 1px gap. Empty groups show the 11.5px Quiet Ink placeholder 还没有任务, or 还没有进行中的任务 once everything in the group has been archived.
- **Task buttons and selection:** task buttons are native buttons whose text is Secondary Ink at rest and ink on hover; the wrapper shows Soft Paper hover and owns the current (`aria-current="page"`) ink fill, ink border and white 600 text. A completed task prepends the 16px green check; its accessible name ends in “，已完成”, and a complete group's button appends “，全部完成”. The ⋯ button is a sibling of the select button, so opening a menu never selects a row. Clicking a group selects its first task (or shows the empty state); clicking a task selects it with its default node — first blocked, else doing, else todo, else the first node (with the all-todo seed this is the first node). Because the header is also the select button, the down-chevron is a static visual cue rather than a collapse toggle. On ≤980px the drawer closes after choosing, focus returns to the menu button, and `window.scrollTo(0, 0)` resets the page to the top so the new map begins below the sticky topbar; focus stays on the chosen row on desktop.
- **Rail footer:** no sample-data line remains. The tree region is the only rail area that scrolls (`flex: 1 1 auto`, `min-height: 0`, `overflow-y: auto`), so the footer stays at the bottom. The demo notice is no longer a bordered box: it is a flex row over a transparent background with a 1px Soft Hairline top only, 9px top padding, 8px 4px 2px margin and a 7px gap; a 14px info icon precedes the bold 11px / 600 Secondary Ink title 静态演示 followed by the wrapping 10.5px / 1.55 Quiet Ink line 演示数据 · 仅保存在当前浏览器. 恢复演示数据 sits directly beneath it. The long local-only disclaimer now lives in the footer under the workspace. In shared mode `.rail-demo` instead reads 共享看板 / 改动实时保存给所有访问者, `#resetDemo` is hidden, `.rail` gains aria-label 任务分组与共享说明, `#localOnlyNotice` is hidden and the page footer switches to shared copy plus the sync status; the local-demo wording above stands when `apiBase` is empty and no key is present.
- **Drawer:** at ≤980px the rail becomes a fixed drawer off the left edge (0.28s cubic-bezier(.2,.8,.2,1)), width `clamp(260px, 76vw, 320px)` (296.4px at 390; 320px at 820–980), 100dvh, top padding `clamp(16px, 2.4vh, 22px)`, with the same stacked actions, section head and chevron tree. A 36px close button, the `rgba(0,0,0,.45)` scrim and Escape dismiss it.

### Completion checks, row actions and archive
- **Completion is derived, not a flag.** `taskIsComplete(task)` is true only when the task has at least one node and every node's status is 已完成 (`done`); `groupIsComplete(group)` is true only when the group has at least one task and every task is complete. The check appears or disappears as node statuses change, and archiving preserves node statuses so the check remains on archived and restored tasks. There is no manual complete toggle.
- **Green check:** a completed task gets a 16px inline-grid check (15px `#i-check` path, stroke 2.2, aria-hidden) before its name inside the task button; on paper rows it uses Complete Mark, and inside the active ink row Complete Mark on Dark. Archived completed task rows use a 14px check (13px glyph) in Complete Mark. The task button's `aria-label` gains “，已完成”; a group whose every task is complete appends “，全部完成” to its aria-label only (empty groups never qualify), with no visual tick on the group. The check uses the done family's deep green on paper and bright green on the ink row; it appears only beside completed tasks (rail active rows and archived task rows), not in the list, badges, map, linear strip or dialogs.
- **⋯ button:** every active task row and group row ends with a 26×26 transparent grid button (6px radius) holding the 16px three-dot more glyph. Its accessible name is 任务操作：name / 分组操作：name, with `aria-haspopup="true"`, `aria-expanded`, `aria-controls="navMenu"`. At rest the glyph is Quiet Ink; hover or expanded fills Soft Paper and turns the glyph ink. On the active ink task row the glyph is literal `#c9c9c3`, and hover/expanded uses a white-16% wash with a white glyph; focus-visible there uses a white outline at −2px offset. The row wrappers own the hover and active fills; the inner task button goes white 600 when current and flexes a 4px gap for the optional check plus the ellipsis name.
- **Popover shell:** the action menu is a non-modal `<nav aria-label="任务与分组操作">` placed beside the rail (the rail's hidden overflow would clip it), not a `<dialog>`. It is position: fixed, z-index 90, 216px wide (max-width `calc(100vw - 16px)`), 5px padding, 1px Strong Hairline border, 12px radius, white, with the Nav menu shadow. Its head stacks a 10px Quiet Ink label 任务 / 分组 with 0.06em tracking over the actual name in 12px / 600 ink with ellipsis. Items are full-width text buttons (padding 7px 9px, 7px radius, 12.5px / 500 / 1.45 ink) with an optional 10.5px Quiet Ink hint below; enabled hover fills Soft Paper, disabled items drop to Quiet Ink at 50% opacity with the default cursor, and `.is-danger` stays plain ink (no red). Notes are 10.5px / 1.55 Quiet Ink with 3px 9px 5px padding. Opening anchors the menu's right edge to the trigger's right edge (left clamped 8px inside the viewport) and places it 5px below the trigger; it flips above when it would overflow the viewport bottom and is clamped within 8px. It toggles from the ⋯ button, sets that trigger's aria-expanded true, and focuses its first enabled item; opening another trigger closes the previous menu. Escape closes it and returns focus to the trigger; outside click, any capturing scroll event, selecting a row or closing the drawer closes it without stealing focus. Choosing an enabled item closes the menu and runs the action; after an archive, restore or confirmed delete the UI re-renders and focus moves to the current nav selection.
- **Task menu:** head 任务 + name. 归档任务 is enabled only when the task is complete, with hint 移入「已归档」，可随时恢复; while incomplete it is disabled and a note reads 所有节点完成后可归档。删除不受状态限制。 删除任务 is always enabled, marked as plain-ink danger, with hint 永久删除，无法恢复. On a completed task 归档任务 receives focus; on an incomplete task the enabled 删除任务 does.
- **Group menu:** head 分组 + name. 归档分组 is enabled only when the group is complete and more than one active group remains, with hint 移入「已归档」，可随时恢复; it is disabled with note 分组内所有任务完成后可归档。 when incomplete, or 至少保留一个进行中的分组。 when it is the last active group. 删除分组 is disabled only for the last active group; otherwise it is enabled with hint 连同任务与节点永久删除 (plain-ink danger). Empty groups can be deleted but not archived. A completed non-last group opens with 归档分组 focused; when archive is disabled and the group is not last, the enabled 删除分组 receives focus; for the last active group both items are disabled, so no item takes focus.
- **Archiving and restoring:** 归档任务 is refused unless the task is complete. It removes the task from the group's active task list, stamps `archivedAt`, pushes it to the group's `archivedTasks`, marks the group updated, saves, re-renders and toasts 任务已归档 · 可在左侧「已归档」恢复. 归档分组 requires a complete group and more than one active group; it removes the group from `state.groups`, stamps `archivedAt`, pushes it to `state.archivedGroups`, and toasts 分组已归档 · 可在左侧「已归档」恢复. Archived items leave the active nav, overview, map, linear strip and list immediately. Restore needs no confirm: restoring a task moves it from `archivedTasks` back into its original active group's tasks, deletes `archivedAt`, selects that group/task/first default node, saves and toasts 任务已恢复 (its green check remains); restoring a group pops it from `archivedGroups`, deletes `archivedAt`, appends it to `state.groups`, selects its first task/default node and toasts 分组已恢复. A restored group's own `archivedTasks` travel back with it and remain archived under it.
- **Deleting and the last group:** 删除任务 is available regardless of completion and calls the native `window.confirm` (e.g. 删除任务「…」？它的 N 个节点会一并删除，无法恢复。); cancel leaves state untouched, confirm removes it and toasts 任务已删除. 删除分组 is unavailable only for the last active group, warns that every task, archived task and node goes with it, and toasts 分组已删除. The inline 删除 buttons on archived rows also confirm (永久删除已归档任务/分组「…」？…) and toast 已归档任务已永久删除 / 已归档分组已永久删除. At least one active group always remains: for the last active group both 归档分组 and 删除分组 are disabled with the note 至少保留一个进行中的分组。 (even when the group is complete, its disabled archive item keeps the generic restore hint). The deletion uses the browser confirm sheet, not the styled dialogs.
- **Selection fallback and focus:** when an archived or deleted task was the selected one, choose the task now at the same index, else the previous one, else the first task of another active group that has one; if no active task remains anywhere, keep the now-empty group selected. When the archived or deleted group was selected, choose the group at the same index, else the previous one, else the first. After the render, focus goes to the current task button, else the current group button, else 新建任务. An archived item cannot be opened while archived; the archive row exposes only 恢复 and 删除.
- **已归档 section:** rendered at the bottom of the group list inside the rail's only scroller when the archived count is above zero: 1px Soft Hairline top, margin 12px 2px 4px, 10px top padding. Its head shows 已归档 on the left in 0.06em-tracked `clamp(10.5px, 0.78vw, 11.5px)` Quiet Ink and a tabular “N 项” on the right, where N is archived groups plus archived tasks inside active groups. Rows are flex with a 3px gap, 5px 2px 5px 7px padding, 8px radius and a Soft Paper hover tint; the copy column (1px gap) holds an ellipsis name at `clamp(11.5px, 0.86vw, 12.5px)` / 500 / 1.45 Secondary Ink and an ellipsis 10px / 1.45 Quiet Ink meta line, followed by two inline text buttons 恢复 / 删除 (10.5px / 1.4, 4px padding, 5px radius, transparent, Quiet Ink; hover white fill and ink) with verbose aria-labels (恢复任务：… / 永久删除任务：…, 恢复分组：… / 永久删除分组：…). Archived task rows carry a 14px green check before the name and meta “任务 · 来自「分组名」”. Archived group rows have no check and meta “n 项任务 · m 个节点”, plus “ · 含 n 项已归档任务” when that group carries its own archived tasks. Order is archived groups newest first, then archived tasks newest first from each active group. A group with nothing active left shows 还没有进行中的任务 in its empty task list once it holds archived tasks, otherwise 还没有任务. The 任务分组 total counts active groups only, and archived state survives reload through `starmap-demo-v5` in the local demo (version 5; the previous v4 key is ignored); in shared mode it travels inside the server board snapshot.

### Star-map plate and node
- **Shell and header:** Night fill, 1px Night border, 18px radius (16px mobile), star-plate shadow, overflow hidden. The map header is `clamp(44px, 5.3vh, 52px)` tall (49px on mobile) with padding 0 `clamp(13px, 1.3vw, 20px)` (0 12px 0 14px mobile), a `clamp(7px, 0.9vw, 12px)` gap and a bottom Night Rule. On the left, one heading group pairs the fluid serif task name, `clamp(15px, 1.2vw, 19px)` / 700 / 1.4 white (15px mobile, single-line ellipsis), with a tabular count 已完成 x / y in 11px Night Muted (10.5px mobile); there is no second task title, tab strip, task meter or percentage. 新建节点 sits at the right. The only way to change task is the rail tree. The stage is a growing flex child (`flex: 1 1 auto`) with a minimum height of `var(--chart-min-h)` = `clamp(296px, 34vh, 430px)`: in desktop chart view the map panel and chart zone fill the flexible first grid row and the stage absorbs the extra height while the header and legend stay fixed. Measured stage heights are 381.8px at 1440×900, 523.8px at 1920×1080, 370.6px at 1600×900, 314.9px at 1280×800 and 296px at 1366×768 (the page scrolls to 785px there).
- **Empty task state:** when the selected task has zero nodes, `renderMap` skips the chart stage entirely — no `#chartStage`, sky, legend or edges. It keeps `.map-head` with the task name, the tabular 已完成 0 / 0 count and the same active 新建节点 button, then shows `.list-empty` with a strong 这个任务还没有节点 and the copy 点击右上角「新建节点」添加第一步，或在左侧任务行的「⋯」里删除这项任务。 `renderLinear` clears the strip and hides it, so there is no linear header or track. `.map-panel > .list-empty` becomes a flex child filling the remainder and centering its content with 26px 20px padding: at 1440×900 the map panel is 612.6px tall (header 47.7px, message area 562.9px). The existing empty-group map message (这个分组还没有任务) uses the same `.list-empty` and gets the same vertical centering. The header's 新建节点 is the only in-panel way back; the task's ⋯ menu carries 删除任务. Creating a node from here uses the normal new-node dialog and yields a `status:'todo'` node with `createdAt` and `statusChangedAt` at now (probe: 重新开始), restoring the map, linear strip, detail card and selection.
- **Default reading:** all eight seeded nodes of 新用户引导优化 open at 待开始, so their night status icons are the large yellow filled circles with dark centre dots. The first node 需求对齐 is selected by default (white border, neutral halo): its two outgoing edges to 用户访谈 and 引导原型 become white active routes, while the other seven dependency arrows remain the yellow dashed todo routes at 0.85 opacity. The map count reads 已完成 0 / 8 while the 增长实验 overview reads 0% and 0 / 0 / 0 / 17.
- **Reading the sky:** the stage sits on the 920×520 design coordinate system (`preserveAspectRatio="xMidYMid slice"` for the sky art); grid strokes, orbit rings, 54 seeded dots and two crosshair ticks are white with low opacity. The plate label reads 工作星群 · Sample data (10.5px / 0.13em, 62% white); the right label reports node and dependency counts (hidden on mobile). Edges are cubic Béziers drawn behind the nodes, re-measured from live element rectangles and trimmed to each node's bounds. Base routes are 1.4px round-capped with 7.6px-wide arrowheads using the bright status tones: done `status-done-bright`, doing `status-doing-bright`, todo `status-todo-bright` dashed 4 7 at 0.85 opacity, blocked `status-blocked-bright` dashed 2 6. Any edge touching the selected node becomes white at 2.1px with its dash removed and a soft white drop shadow; edges leaving the selected node gain a flowing 3 8 dash.
- **Node surface:** each map node is a native button, absolutely positioned by percentages and centred with a translate. At rest it is transparent and borderless with 8px 10px 8px 8px padding, 8px gap, 11px radius, max-width 170px. Hover adds 7% white fill and a 24%-white border. Selected becomes `#1d1d1d` with a white border and the neutral selection halo; a just-changed node gets a white border and white date plus "· 刚刚更新" for 3.2s. Titles are 13px / 600 pale `#f2f2ed` (12.5px mobile), dates 10.5px tabular Night Muted (10px mobile, `#d4d4ce` when selected); node titles now wrap to show the full name — no ellipsis — within a 121px title column (108px mobile), using `overflow-wrap: anywhere` and balanced lines. Mobile node cards use `width: max-content` capped at `min(154px, 42vw)` (title `min(108px, calc(42vw - 48px))`) so the alternating right column is not squeezed by the leftover width; card height grows with line count and edges/selection remain measured from the actual DOM rect. Each map node's status icon is now a 28px filled circle (26px mobile) drawn by the shared circular `starMark()`; there is no orbit animation on doing.
- **Dragging:** the node button is the drag surface — no handle icon was added. It has `cursor: grab`, `touch-action: none` and `user-select: none`; Pointer Events begin on primary pointerdown, capture the pointer, and only after 5px of travel add the dragging state to the node and body (which locks scroll, suppresses text selection and sets grabbing cursors). Below 5px the gesture remains a click that selects the node. While moving, the node follows the pointer inside a 4px stage inset and `requestAnimationFrame` redraws edges live. The dragging node lifts with `#262626`, a white border, z-index 6 and the dragging shadow. On pointerup the node becomes selected and its position is saved: `pos.w` in 920×520 desktop coordinates, or `pos.m` as 0–1 ratios at ≤760px. In the local demo the toast reads 节点位置已保存 · 仅保存在此浏览器, and the state persists under `starmap-demo-v5` (version 5; the previous v4 key is ignored, and a missing createdAt is backfilled from statusChangedAt on load); in shared mode the toast reads 节点位置已保存 · 正保存到共享看板 and the position is submitted inside the server board snapshot (a conflict-free server save may then toast 已保存到共享看板). A cancelled drag restores the previous layout without saving. There is no keyboard repositioning.
- **Legend:** a Night bar with a top Night Rule, min-height 40px, 6px `clamp(13px, 1.3vw, 20px)` padding, four 22px night circular status icons with 11px labels coloured by the bright status inks (green, orange, red, yellow) and 6px 16px gaps; the right-aligned 10.5px hint reads 拖动节点调整位置 · 点击查看进展. At ≤1120px the hint is hidden; mobile stacks the legend with 8px 14px 9px padding and shows the hint as wrapping text.

### Linear progress strip
- **Shell and header:** white rounded panel (`paper-raised`, 1px Hairline, paper-sheet shadow, 18px radius, 16px mobile), padding `clamp(8px, 1.2vh, 12px) clamp(12px, 1.4vw, 20px) clamp(7px, 1vh, 10px)` (10px 12px 9px mobile), spanning both workspace columns directly under the map-and-card row. The header is a space-between row with vertically centred items: the serif heading 线性进度 (`clamp(16px, 1.25vw, 20px)` / 700 / 1.35 ink; 16px mobile) on the left, and a non-shrinking right-hand meta group (8px gap) holding the tabular 已完成 x / y count in 11px Quiet Ink plus the overflow arrow group. As the auto-height last grid row it is bottom-flush with the workspace and sits directly above the page footer (its bottom is 861.1px in a 1440×900 viewport and 1037px at 1920×1080); it never floats over or overlaps the map. The panel hides in list view, for an empty group and for a task with zero nodes (its markup is cleared and `hidden` set).
- **Overflow navigation:** the arrow group (aria-label 线性进度左右滚动) holds two 24px outlined icon buttons with 14px left/right chevrons, a 6px radius, white fill, 1px Hairline border, ink stroke and a 4px gap; their aria-labels are 查看左侧节点 and 查看右侧节点. It is hidden by default and appears only when the horizontal scroller actually overflows by more than 4px (`scrollWidth − clientWidth > 4`). With the fluid 118–148px columns the 8-step demo fits without arrows at 1920, 1600, 1440, 1366 and 1280 (measured steps 192.25, 153.55, 137.6, 130.5 and 122.2px) and down to 1240px; it first overflows at 1230px (948px track vs 936px scroller) and at 1161px is 948px vs 872px, staying in its overflowing arrow state throughout the ≤1160px stack and the mobile layout. At 1024×900 the scroller is 743px, and at 390×844 it is 342px; no time label is clipped at any sampled width. The previous arrow is disabled within 2px of the left end and the next arrow within 2px of the right end (disabled buttons drop to 30% opacity). An enabled click scrolls only the strip, by `max(160px, 70% of the scroller's client width)`, smoothly unless reduced motion is requested. Visibility and disabled states are re-evaluated on scroll, after each render and on window resize.
- **Track:** the horizontal scrolling wrapper carries the ordered list. The track is a CSS grid with one column per node — `grid-auto-columns: minmax(var(--linear-step-min), 1fr)` with `--linear-step-min: clamp(118px, 9.3vw, 148px)` — and a minimum width of `steps × var(--linear-step-min)`; the 8-node 新用户引导优化 strip resolves to 137.6px columns at 1440, 122.2px at 1280 and 192.25px at 1920 (1600: 153.55px, 1366: 130.5px). A 2px solid ink rule is drawn with `::before` at **53px** from the top, inset by a half column on each side (`50% / steps`) so it runs exactly from the first marker centre to the last. A one-node track adds the single class and hides the rule. The track never reorders nodes: it follows the task's node array.
- **Step — two clocks around the rule:** each step is a centred native button whose vertical order is **node name → 创建 time → circular status marker → 更改 time**. The label is `clamp(11.5px, 0.9vw, 13px)` / **600** on a fixed 18px line, truncated with ellipsis, in Secondary Ink; hover darkens it to ink, and the selected step turns it ink / 700 with a 3px underline. Below it comes `创建 YYYY-MM-DD HH:mm` (1px top margin); then the 28px white disc marker holding the 26px paper-tone status circle (5px top margin, centre exactly on the 53px rule); then `更改 YYYY-MM-DD HH:mm` (5px top margin). Both time labels share a 15px line-height/height, `clamp(9px, 0.76vw, 10.5px)` type, tabular numerals, centred ellipsis and Quiet Ink; both switch to Secondary Ink inside the selected step. Hover scales the marker to 1.08. The selected step rings the marker with `0 0 0 2px #ffffff, 0 0 0 4px #0b0b0b`; focus outline is ink at 2px offset. The button's aria-label reads 名称，状态，创建于 YYYY年M月D日 HH:mm，状态更新于 YYYY年M月D日 HH:mm. **No due date appears in the strip anymore**; due dates remain in the map-node meta and the list's 计划日期.
- **Timestamp meaning:** `创建 …` comes from `createdAt` and is fixed at creation. Seeded nodes derive it from a per-task base plus 9 minutes per node index (新用户引导优化 starts 2026-12-14 09:00 and runs to 10:03 for its eighth node; all 39 seeded nodes carry one). New nodes and every template node in a new task receive the creation stamp as `createdAt`, `statusChangedAt` and `updatedAt`. `更改 …` comes from `statusChangedAt`, equals the creation stamp until the owner changes status, and moves only when a status button is pressed; the card's 状态更新于 line is the same value in long form. Title edits mirror only to the node/linear name; title, 备注, links, owner and planned-date edits never rewrite either time text or the card timestamp.
- **Behaviour:** on every render and selection change the strip auto-centres the selected step inside its own scrollport by adjusting only its scroll position (clamped to the ends; when the strip fits nothing moves), so a node selected on the map or in the list is brought into view here without moving the page. Clicking a linear node selects that node everywhere (focus returns to the linear node on wide screens); selecting it on the map or in the list updates the ring and underline here. Status changes recolour the paper-tone marker through the shared circular status icon and update the lower time. Inline title edits update the step label in place through the mirror update. On mobile the one-line rule stays intact and scrolls inside the panel; the page does not overflow horizontally.

### Inline-editable detail card
- **Shell and reading order:** white, 1px Hairline border, 18px radius (16px mobile), paper-sheet shadow, padding `clamp(14px, 1.3vw, 19px) clamp(14px, 1.3vw, 19px) clamp(12px, 1.1vw, 16px)` (16px all round on mobile), flex column. In desktop chart view it stretches with the flexible first grid row (about 471.5px tall at 1440×900) while its content stays top-anchored; in list view it keeps its intrinsic height. The top row pairs the task name (13px ink star icon plus 11.5px / 500 Quiet Ink label) with the status timestamp on the right: a 5px ink dot and 10.5px tabular Quiet Ink 状态更新于 YYYY年M月D日 HH:mm, fed only by `statusChangedAt`. Below come the editable title, the labelled 备注 block, the four-button status group, conditional attention/next-step copy, a two-column metadata grid (负责人, 计划日期), the unnamed work-links box and a right-aligned footer-actions row holding the 删除节点 text button. The read-only 前置节点 row is gone from the card, as is the whole visible save/persistence hint line; dependency data still drives map edges and the new-node dialog's 前置节点 select. There are no static title/description headings, no separate add-note button, notes timeline or notes list, no edit-node button or edit dialog and no save/cancel footer — this card is the editor.
- **Title field:** a native text input, `clamp(23px, 1.95vw, 31px)` / 700 serif at 1.28 line-height (28.08px at 1440; `clamp(24px, 6.8vw, 28px)` on mobile), ink, maxlength 28, transparent background and 1px transparent border, 7px radius, 2px 5px padding, widening by 10px over the card's content width to give the text room. Hover reveals a Hairline border and a near-white wash (`#fbfbf8`); focus removes the outline and shows an ink border, white background and a 3px `rgba(0,0,0,.08)` ring. Placeholder text is Quiet Ink.
- **备注 field:** a directly editable, visibly labelled textarea wrapped in the remark block (8px bottom margin). The label 备注 (`for="nodeDescInput"`) is 10.5px / 600 / 1.5 with 0.04em tracking in Quiet Ink, 1px bottom margin; the textarea carries `aria-label="备注"` and placeholder 填写这个节点的备注…, maxlength 220. It is an auto-growing textarea, `clamp(12px, 0.9vw, 13.5px)` / 1.66 Secondary Ink (12.5px mobile), min-height 32px, 1px transparent border, 7px radius, 4px 5px padding, no resize handle, hidden overflow; `field-sizing: content` plus a JavaScript height pass (`max(30, scrollHeight)`) keeps it as tall as its content. Hover and focus states mirror the title field. It is the only visible field label in the card besides the metadata labels; the value is stored in the existing `desc` property, not in a notes array.
- **Status group:** four equal native buttons in the order 待开始 / 进行中 / 需关注 / 已完成, 5px gap (4px mobile), 9px bottom margin. Each is `clamp(32px, 2.6vw, 38px)` min-height (35px mobile), 5px 3px padding (5px 2px mobile), 8px radius and `clamp(11px, 0.82vw, 12px)` / 500 / 1.3 label (11px mobile). Inactive options use their status soft tint as background, deep status ink as text and a status-matched border (todo `#d8c586`, doing `#e3bc98`, blocked `#e4b4ae`, done `#a9cdb8`); hover keeps the soft tint and strengthens to the state-ink border. The pressed option uses that state's solid deep ink for background and border, white 600 label and a 22px night-tone circular status icon (bright filled circle with dark inner check, play triangle, exclamation or centre dot). Inactive options show the 22px paper-tone circle. Focus offset is 2px. Every node opens with 待开始 pressed in ink-amber; this group is the only status control in the product.
- **Immediate result:** choosing a different status sets `node.status`, stamps `statusChangedAt` with the current time, fills the next-step suggestion when empty, marks the group updated, calls `saveState()` (localStorage in the local demo; the shared queue in shared mode) and re-renders. The status icon, incident edges, overview segments and counts, list badge, linear marker, the linear lower 更改 time and the card's 状态更新于 line all change together; the creation time above the rule never moves. The node briefly reads "· 刚刚更新" and focus returns to the newly chosen option. A toast repeats the outcome and full timestamp: 状态已改为「已完成」 · 状态更新于 2026年12月21日 11:32 (3.8s). Clicking the already-active status is a no-op and does not reset the timestamp. If 备注 (or another field) is still focused with unsaved text when a status button is clicked, the focus-out/change path commits the field first, then the click applies the status — the remark is saved and survives the re-render. New nodes and new tasks receive `createdAt`, `statusChangedAt` and `updatedAt` at creation.
- **Conditional copy:** a blocked node with waiting or impact copy shows the attention box: 1px `status-blocked` border, 10px radius, 7px 10px padding and a subtle 135° red hatch (`#fff9f8` 0–6px / `status-blocked-soft` 6–7px), with a 22px paper-tone blocked circle (red fill, white exclamation) in a 22px grid column and 11.5px / 1.62 `#252522` text; bold labels 在等 and 影响 end with a quiet slash (`#9a6d67`). A non-done node with next-step copy shows a 15px arrow, bold 下一步 + slash and 11.5px / 1.55 Secondary Ink text, between Soft Hairline rules. Both blocks disappear when their condition no longer holds (for example, a done node hides 下一步 and the attention box).
- **Metadata grid:** a two-column `minmax(0, 1fr) minmax(0, 1.15fr)` grid (8px 12px gap; 8px 9px at ≤380px), 9px top padding, 7px bottom margin and a top Soft Hairline. 负责人 and 计划日期 are editable inputs with 10.5px / 0.03em Quiet Ink labels and 12px / 500 values. The former wide third row 前置节点 (and its `.meta-item-wide` styling) is removed; dependency data remains in `node.deps` for the star-map edges and the new-node dialog only. Each meta input is transparent, `clamp(26px, 2.1vw, 30px)` tall, 1px transparent border, 6px radius, 2px 5px padding, 12px / 500 / 1.55, and widens by 10px. Hover and focus mirror the title field. The date field is a native date input at 11.5px (11px mobile, 10.5px ≤380px) with a 65%-opacity native calendar indicator.
- **Work-links text box:** immediately after the metadata grid, before the sr-only state and footer actions, is one unnamed multi-line textarea `#nodeLinkInput` (`data-node-field="links"`, `rows="2"`, `maxlength="2000"`, `spellcheck="false"`): placeholder 可粘贴工作链接或文字…, `aria-label="工作链接或文字"`, and no visible label or field name. It is full width with min-height 60px, max-height 180px, margin 0 0 8px, padding 8px 10px, a 1px solid Hairline border, 10px radius, `#fbfbf8` fill, 12px / 1.65 ink text, `resize: none`, `overflow-y: auto` in CSS and `field-sizing: content`. Placeholder text is Quiet Ink; hover uses a Strong Hairline and white fill; focus shows an ink border, white fill and the same 3px neutral focus ring (`rgba(0,0,0,.08)`) as the other fields. JavaScript `autoGrowDetailLinks()` sets height auto → `min(180, max(60, scrollHeight))` and sets overflow-y to auto only when the natural height exceeds 180px (hidden otherwise); it runs after render, on input, on commit, after Escape and on resize. The value is plain text stored in `node.links` (trimmed on commit): multiple lines and URLs are kept as typed, never parsed, linkified, validated or shortened. Every node — seeded, newly created and template-created — starts with `links: ''`; loading a node without the field defaults it to ''. It never affects status, either clock, the map or the linear strip. A three-line sample measured 75px; 25 lines hit the 180px cap with internal scroll; maxlength is 2000.
- **Inline save behaviour:** an edit baseline is captured when a field receives focus. Fields commit on `change` and on `focusout`, so blur/Tab auto-saves text inputs, the native date picker, the 备注 textarea and the work-links textarea alike; Enter in single-line fields and Ctrl/Cmd+Enter in the 备注 or links textareas blur to commit. Typing updates the node and its mirrors (title also to the map and linear label; due date to map meta and list) live, and writes 正在编辑… only to the sr-only `#inlineEditState` live region. After a commit the baseline re-arms while the field is still focused, so choosing a second date in the same focus session compares against and saves the newer value instead of the original. On commit values are trimmed; an empty title, owner or date is rejected, restored to the baseline, written to the live region and shown as a visible toast (名称不能为空，已恢复 / 负责人不能为空，已恢复 / 计划日期不能为空，已恢复); 备注 and links may be emptied. An edited value that returns to its baseline writes 修改后自动保存, while merely focusing and leaving a field does not overwrite the current state. A real change stamps `updatedAt`, sets the group's updated time to 刚刚, saves, redraws the overview, updates the mirrors, writes 已保存 · HH:mm to the live region, and shows the toast 节点内容已保存 (without the old local-only suffix). **Content and 备注 edits never touch `node.status`, `node.statusChangedAt` or `node.createdAt`:** the card's 状态更新于 line and both linear time labels stay where they were. Escape restores the field and the node to the baseline, updates mirrors, writes 修改已取消 to the live region, shows toast 修改已取消, and blurs without saving (the change and focusout events that follow find no baseline and do nothing). Because mirrors are updated in place, the focused input is not rebuilt while typing.
- **Footer actions and delete button:** beneath the work-links box sits `.detail-footer-actions` — a right-aligned flex row (`justify-content: flex-end`, `align-items: center`, min-height 20px, 10.5px / 1.5 Quiet Ink). Its only child is the native text button `#deleteNodeBtn` (title 删除当前节点, label 删除节点): quiet 10.5px inherited text in Quiet Ink on transparent, no border, no icon, 0 padding, underline with a 2px offset and `#a3a39d` decoration; hover turns text and underline ink; focus-visible keeps the ink outline with a 2px offset and 2px radius. The old `.detail-inline-actions` wrapper with 仅保存在此浏览器 is removed, and there is no save/cancel footer. 删除节点 is the only node-delete affordance in the product; no node-row menu or bulk delete was added.
- **Node deletion:** a delegated click on `#deleteNodeBtn` calls `deleteCurrentNode()`, which returns unless a selected task and node exist. One native `window.confirm` guards it; the non-last message is 删除节点「名称」？依赖它的前置关系会一并移除，删除后无法恢复。 and the last-node message is 删除节点「名称」？这是任务「任务名」的最后一个节点，删除后任务会变空，无法恢复。 Cancel leaves state, selection and focus untouched. Confirm splices the node from `task.nodes` at its index, filters that node's id out of every remaining node's `deps` (the deleted node's own predecessor list disappears with it; dependents lose that reference and may become roots), sets `selectedNodeId` to `task.nodes[index] || task.nodes[index - 1] || null`, clears any inline-edit baseline and any recent highlight for the deleted node, touches the group's updated stamp, calls `saveState()` (the local demo writes `starmap-demo-v5` v5; shared mode queues the server board), re-renders and toasts 节点已删除. Nothing is rewired to a substitute predecessor. On wide chart or list views focus moves to the next node's map button or list row; at ≤1160px it moves to `#detailPanel` without scrolling the page. When no node remains, wide screens focus the 新建节点 button in the map (chart) or list header, while the stacked layout focuses the detail panel. Positions, statuses and both clocks of surviving nodes are preserved. Deleting a node never deletes its task.
- **Empty card:** three cases share the 25px serif heading and 13px / 1.8 Quiet Ink explanation in 28px 6px padding. With no task in the group: heading 还没有节点, copy 点击左侧导航栏的「新建任务」，创建这项分组的第一组节点。 With a task that has nodes but no node selected: heading 选择一个节点 and the hint that a node selected from the map, linear strip or list will appear there for direct editing. With a task that has zero nodes: heading 还没有节点, copy 点击星图或清单右上角的「新建节点」添加第一步，或在左侧任务「⋯」里删除这项任务。 There is no create or delete button inside the card; its empty state points to the 新建节点 button in the map/list header and to the task's ⋯ menu.

### Status controls, badges and change time
- **Change-time label:** introduced by its 5px ink dot, the 10.5px tabular Quiet Ink 状态更新于 YYYY年M月D日 HH:mm always stays visible above the title and status group. It reads `statusChangedAt`, never `createdAt` or `updatedAt`; it never abbreviates the year and changes only when a status button changes the status. The same full timestamp appears in the status-change toast.
- **Badges:** 999px pill with `2px 7px 2px 5px` padding, 10.5px / 600 / 1.5 label and an 18px paper-tone circular status icon immediately before the text. Each status badge uses its soft tint as fill, its deep status ink for text and border: done green, doing orange, todo yellow with a dashed border, blocked red with a 135° pale-red hatch (`status-blocked-soft` 0–5px / `#f7cec8` 5–6.5px) and a deeper red border. Every desktop-table badge carries the 18px circle plus its label (the mobile list button's `.star-mark` rule enlarges that nested badge icon to 22px); with the all-todo seed every row opens with the dashed yellow 待开始 badge. Badges never carry the task completion check — that is only inside rail task rows and archived task rows.

### List view
- **Shell and header:** same white sheet, Hairline, 18px radius and paper-sheet shadow as the card, with 17px 20px 11px padding (15px 14px 9px mobile). Header: the serif 节点清单 title (23px / 1.35; 21px mobile), an 11.5px / 1.6 Quiet Ink subtitle (共 N 个节点 · 按任务排列，点击任意节点在右侧直接编辑) and the ink-on-paper 新建节点 button. In list view the grid resets to auto rows with `align-items: start; align-content: start`, the linear panel is hidden, and the card on the right stays start-aligned at its intrinsic height while the list takes its natural height (the page scrolls with the table — 1,256px tall at 1440×900 for the 17-node 增长实验).
- **Table:** 100% width, 440px minimum, 12px text, inside an `overflow-x: auto` wrapper. Header cells are 10.5px / 500 Quiet Ink between Hairline rules; four columns only — 节点, 状态 (94px), 负责人 (94px), 计划日期 (76px) — with 8px cell padding. Task-group rows begin with 16px serif titles and 10.5px / 500 tabular Quiet Ink progress meta (已完成 x / y 个节点 · pct%). Rows use Soft Hairline dividers, `#f6f6f2` hover and `#efefeb` selected fill. Node buttons pair a 22px paper-tone circular status icon with a 12.5px / 600 ink title; hover or selection underlines it (3px offset). Other cells are `#484844`; the status column uses the 18px circular icon + label badges. The list prints the **planned date** (`due`) only; it has no creation/status timestamps and no 备注 column — the remark is edited only in the detail card.
- **Mobile stacked list (≤760px):** the table wrapper is hidden and the stacked list shows. Each task gets a 16px serif heading on a Hairline, with tabular 10.5px progress meta beside it; each node is a full-width button grid of 22px circular status icon, copy and a label badge whose nested icon is also 22px through `.ml-node-btn .star-mark`, gap 8px, padding 8px 5px, radius 7px. Copy is a 12.5px / 600 ink title over 10.5px Quiet Ink metadata showing only owner · date. Hover `#f4f4f0`; selected `#efefeb` with a bold underlined title. No horizontal scroll and no remark column.
- **Empty task rows:** a task with zero nodes still gets its task-group header (已完成 0 / 0 个节点 · 0%) and keeps the list header's 新建节点 button. In the desktop table its rows are replaced by one `.list-task-empty` cell spanning all four columns: 这个任务还没有节点，点击右上角「新建节点」。 (11.5px Quiet Ink, 11px 0 7px padding, 1.5 line-height). The stacked mobile list shows `.ml-empty`: 这个任务还没有节点。 (11.5px Quiet Ink, margin 4px 0 8px, line-height 1.55). Selecting its nav task leaves the detail card in the zero-node 还没有节点 state; the task can be repopulated from the header or deleted from its ⋯ menu.
- **Mirrors, export and sync:** the list, map, linear strip, counts and badges always describe the same in-memory board (local demo or shared server view). The topbar's 导出任务看板 PDF is still only a print-first snapshot of the current active group's active tasks and never syncs by itself; the old 复制演示链接 action is removed. In shared mode the only sync surfaces are the footer `#syncStatus` and the blocking gate described under Shared mode.

### Group heading, PDF export and print report
- **Editable group summary:** the sentence under the group title is now `<textarea class="group-summary-input" id="groupSummary" rows="1" maxlength="240" placeholder="写一句话说明这个分组…" aria-label="分组说明（可直接编辑）" spellcheck="false">`, with no visible label. It sits under the title inside `.page-head-copy` at max-width 70ch, width `calc(100% + 10px)`, min-height 26px, margin `3px -5px 1px`, padding `2px 5px`, 7px radius, transparent borderless background and `clamp(12.5px, .95vw, 14px)` / 1.6 Secondary Ink text, hidden overflow and no resize; `field-sizing: content` plus `autoGrowGroupSummary()` (`height:auto` → `max(24, scrollHeight + 2)`) make it grow. It measures 28px tall at 1440×900, 27px at 390×844, 48px at 320×720, and 50px for two lines. Hover reveals a Hairline border and `#fbfbf8`; focus shows an ink border, white fill and the 3px neutral focus ring; placeholder is Quiet Ink. Focus stores the group's backup, input marks dirty and grows, `change`/`focusout` commit, Enter (no Shift) commits by blurring, Shift+Enter inserts a newline, Escape restores the previous value, blurs and toasts 修改已取消. A commit trims the value; if changed it writes `group.summary`, calls `touchGroup` so `updated` becomes 刚刚, saves through `saveState()` (`starmap-demo-v5` in the local demo; shared queue in shared mode), redraws the overview and toasts 分组说明已保存. Refresh persists in the local demo and once the shared save succeeds. The initial editable value is 验证新用户首周激活路径，为下一季度留存方案提供依据。; new groups default to 还没有填写分组说明。 The old 本周重点 line is gone: no `.group-focus`, `#groupFocus`, weekly star/slash block or live `group.focus` remains, and the sentence 先确认埋点口径，再把引导文案和开发联调推上线。 no longer renders (seed literals are stripped by `createSeedGroups()` / `normalizeGroup()`). Removing that row gives the map stage about 22px more height at 1440×900 (362.8 → 381.8px).
- **Topbar export button:** the only right-side action is `#exportPdf.export-btn`, labelled 导出任务看板 PDF with a 16px `#i-download` icon and `title="导出当前分组到 PDF（在打印窗口选择“另存为 PDF”）"`. It is an inline-flex ~32.8px-tall outline button: gap 6, padding 7px 11px, 1px Strong Hairline border, 9px radius, white fill, 12px / 600 / 1.4 ink text; hover inverts to ink fill with white text and active nudges down 1px. At ≤760px padding is 6px 9px, font 11.5px, gap 5px and the label stays visible (it measures ~134.9×30.1px at 390). The old 复制演示链接 button (`#copyLink`, `copyLink()`), `.copy-btn` rule and 34px avatar are removed; no avatar, share or copy action remains in the topbar.
- **Print report structure:** `#printReport` is a `section.print-report` after the toast, hidden on screen. `renderPrintReport()` rebuilds it from the currently selected active group (`state.groups`, not archived groups): brand 星图 · 工作进展看板; serif h1 group name; period; live `group.summary` (pre-wrap); overview row with percentage, 整体进度, 已完成 x / y 个节点 and the four-state counts 已完成 · 进行中 · 需关注 · 待开始. Each active task becomes `.print-task` with a serif h2 task name, `x / y 个节点已完成`, and an optional green-outlined `已完成` tag when the task is complete; its `.print-table` has five columns 节点 / 备注 / 工作链接, 状态, 负责人, 计划日期, 时间. A row prints the node name, optional `备注` from `desc`, each non-empty line of `links` as its own `.print-links div`, a `.print-status` soft-tint badge (todo dashed, blocked red hatch; print `已完成` tag in done green), owner, due date, and compact 创建 + 更改 timestamps. A zero-node task gets a spanning `这个任务还没有节点。` row; an empty group gets `这个分组还没有任务。` The report renders text labels in soft-tint status pills only — it does not draw the circular status SVG icons. Footer: `生成于 YYYY年M月D日 HH:mm · 星图工作进展看板 · 当前分组「name」的活动任务（不含已归档）`. Initial 增长实验 renders 3 `.print-task` and 17 rows; archived tasks/groups are excluded and links appear once entered. A one-line `已完成` tag is added only for a task whose every node is done.
- **Printing and export:** `exportBoardPdf()` calls `renderPrintReport()` then `window.print()`; a `beforeprint` listener also calls `renderPrintReport()` for Ctrl/Cmd+P. There is no server-side file write. `@media print` sets `@page { size: A4 landscape; margin: 11mm 12mm }`, white html/body, hides every body child except `.print-report` (`display:none !important`) and displays that report (`display:block !important`, 10pt / 1.55 UI sans, `print-color-adjust: exact`). Print rules draw a 2px ink rule under the report head, a fixed-layout five-column table, a repeating `thead`, `break-inside: avoid` rows, `break-after: avoid` task heads and 8–10.5pt type; `.print-complete` is a green outlined tag. The generated `docs/task-board-export-sample.pdf` is a two-page A4-landscape sample with multi-line links and all four states. Actual page size, margins and backgrounds depend on the browser print window (the user must choose “另存为 PDF”).
### Dialogs and toast
- **Dialog shell:** three native `<dialog>` sheets — 新建任务, 新建节点 and 添加分组 — all opened with `showModal()`. 节点 is create-only; no edit mode exists. Each sheet is `min(560px, calc(100vw - 28px))` wide, max-height `min(90dvh, 770px)`, white, 1px `#b8b8b2`, 20px radius, Dialog shadow and no padding; the backdrop is `rgba(0,0,0,.48)` with 3px blur. At ≤760px it is `calc(100vw - 18px)` wide, max-height 92dvh, 17px radius. Close buttons, backdrop clicks and Escape dismiss them. Permanent deletion does not use a fourth styled sheet: node, task, group and archived-row deletions all call the browser's native confirm prompt instead.
- **Structure and fields:** 21px 24px 14px header with a 26px serif title (23px mobile), 12px / 1.65 Quiet Ink hint capped at 44ch and a 34px icon close button (9px radius, Soft Paper hover). The 17px 24px 7px body scrolls; form rows are two columns with 13px gap and 12px bottom margin (single column mobile). Fields are white with 1px `#b8b8b2`, 10px radius, 13px / 1.5 ink, 41px height (textareas min 72px, 8px 11px padding, vertical resize); labels are 12px / 600 ink with optional 11px Quiet Ink helpers. Focus uses an ink border and 3px `rgba(0,0,0,.11)` ring; invalid fields use an ink border with a 2px ring and 11.5px / 600 ink field error; disabled fields fill `#f0f0ec`; form errors sit on `#f0f0ec` with an `#a9a9a3` border, 8px radius, 8px 10px padding and 12px / 500 ink text. The select uses an authored data-URI chevron. Template radio cards are hidden native inputs with visible 11px-radius Soft Paper cards: 9px 11px padding, `#bfbfb9` border, 12.5px / 600 title, 11px / 1.6 Quiet Ink description; hover border `#8c8c86`; checked uses Soft Paper, an ink border and a 1px inset ink ring; keyboard focus draws the standard 2px ink outline. The footer is fixed white with a Soft Hairline top, 13px 24px 18px padding (12px 17px 15px mobile), right-aligned ghost 取消 and primary submit with min-width 84px. Dialog internals keep their fixed pixel sizes rather than the fluid display ramp.
- **新建任务:** 任务名称 (required, maxlength 28), 所属分组 select (defaults to the current group) and 目标日期 date in a row, optional 一句话目标 (maxlength 120), then the 初始节点 fieldset with two radio cards: 四步模板 (需求确认 → 方案设计 → 执行推进 → 验收复盘, default) and 只建起点 (a single 明确下一步 node). Footer submit 创建任务. On success the task is appended to the chosen group; every template node is created as `status:'todo'` with `createdAt`, `statusChangedAt` and `updatedAt` all equal to the creation stamp, chained by predecessor, and the app switches to chart view with the new task and first node selected. The toast reads 任务已创建 · N 个节点已放入星图 (3.6s). A single-start task renders one linear node with the rule hidden.
- **新建节点:** 节点名称 (required, maxlength 28), 所属任务 select and 前置节点 select in a row (无（作为起点） or an existing node with its status in parentheses; changing the task repopulates the options), then 负责人 (default 周宁) and 计划日期 (default seven days out, date) in a row, and an optional 备注 textarea labelled **备注 选填** (maxlength 220, placeholder 写下这个节点的备注…). **There is no 状态 selector in this dialog.** Its hint reads 把下一步拆成一个清楚的节点，并决定它接在谁后面；新节点默认从待开始起步。 Footer submit 创建节点. Every new node is created with `status:'todo'`, `createdAt` = `statusChangedAt` = `updatedAt` = the creation stamp, `next` from the todo suggestion, the chosen single predecessor, no waiting/impact copy, the entered 备注 in `desc`, and a desktop position chosen by the collision-avoiding placement routine. It is saved and selected; the announcement is 节点已创建 · 仅保存在此浏览器 in the local demo or 节点已创建 · 正保存到共享看板 in shared mode (a conflict-free server save may then toast 已保存到共享看板). The same dialog repopulates an empty task: its first node is created with `status:'todo'` and `createdAt` = `statusChangedAt` = `updatedAt` = now, then the map, linear strip, detail card and selection all return. There is no edit-node dialog.
- **添加分组:** 分组名称 (required, maxlength 20) and optional 一句话说明 (maxlength 120). Footer submit 创建分组. On success an empty group is appended with `tasks: []`, period/focus cleared, summary set to the entered line or 还没有填写分组说明。, `updated` set to 刚刚. The new group is selected, the view returns to chart, the dialog closes and the toast reads 分组已创建 · 在左侧点击「新建任务」开始填充. The empty group then shows an honest empty map, an empty card, a 0% overview with an empty grey track, and — in list view — an empty 还没有任务 message. The desktop focus moves to the rail's 新建任务 button. On ≤980px the drawer closes after creation, so continuing requires reopening it; there is no separate 新建任务 or add-group button inside the empty panels.
- **Toast:** fixed bottom 24px (14px mobile), centred, max-width `calc(100vw - 28px)`, ink fill, 1px 16%-white border, 999px radius (14px mobile), 9px 15px padding, 12px / 1.55 white text, toast shadow and z-index 100. Hidden state is opacity 0, translated down 12px; the visible state fades/slides in for about 3s (task creation 3.6s, status messages 3.8s). Local-demo messages name the local-only scope where relevant; in shared mode, creation and drag immediately announce the pending shared save (节点已创建 · 正保存到共享看板 / 节点位置已保存 · 正保存到共享看板) and a conflict-free server acknowledgement may then toast 已保存到共享看板. Gate and sync-status copy carry the connection truth.

### Shared mode: gate, sync footer and shared copy

- **Mode selection and architecture:** shared mode is optional and configuration-driven; there is no in-page toggle. With `window.STARMAP_CONFIG.apiBase === ""` and no key it is the local demo above (`starmap-demo-v5`); a `file:` page with no key stays local even if `config.js` carries an `apiBase`. A non-empty HTTP(S) `apiBase` in `config.js` (public; no secret) makes shared mode active; `#key=…` in the link fragment supplies the credential. `share-core.js` resolves the config and sends the fragment secret only in the `X-Board-Key` request header against `GET`/`PUT /api/board` (and `GET /api/revisions`). The static GitHub Pages front end reaches the owner's work PC through an HTTPS tunnel (Tailscale Funnel or Cloudflare Tunnel) to a Node 22.13+ server that by default binds only `127.0.0.1:8787` (22.5–22.12 need an experimental built-in SQLite flag and are below this floor); board state, positions, archive and history live in `server/data/board.sqlite` (gitignored; the last 2,000 versions are kept and `server/restore.mjs` restores manually). The service checks auth, schema/lengths/status whitelist and body size, and serves only a static allowlist. Shared mode never reads or writes `starmap-demo-v5`; only per-browser selection/view state stays local in `starmap-ui-v6`.
- **Two link capabilities and key files:** server access has exactly two link-level capabilities and no accounts. `server/data/access-key.txt` is the edit key; the existing edit link is unchanged, and the legacy `share-link.txt` is still an edit link. `server/data/view-key.txt` is the auto-generated 28-byte base64url view-only key (must differ from the edit key; `STARMAP_VIEW_KEY` can set it), and `server/workday.mjs` writes the two links to `edit-link.txt` and `view-link.txt`. `GET /api/board` derives `role: "edit" | "view"` by constant-time comparison of `X-Board-Key` and returns the same board with that role; an unknown key is 401. The edit key may GET/PUT `/api/board` and GET `/api/revisions`; the view key may GET `/api/board` only, while its PUT and `/api/revisions` return 403 `read_only` (no write path). There are no logins, per-person roles, member permissions, audit trail, link expiry or rate limits; edit-link holders can view and edit while the PC is online, view-link holders can only view, and the two keys rotate independently (deleting/restarting one key file invalidates only that link). Cloud backup is still absent.
- **Shared chrome swap:** `initSharedMode()` adds `.shared-mode` to `<html>`, hides `#localOnlyNotice` and `#resetDemo`, sets the shared footer/rail copy, sets `.rail` `aria-label` to 任务分组与共享说明, and reveals `#syncStatus`. For the edit role those read 共享看板 · 改动实时保存并同步给所有访问者 and 共享看板 / 改动实时保存给所有访问者. For the view role `applySharedRoleChrome()` instead sets `#footNotice` to 共享看板 · 只读查看, `.rail-demo` to 只读查看 / 编辑请使用可编辑链接, and adds `html.is-readonly`; see Read-only link view. The local demo keeps 静态演示 / 演示数据 · 仅保存在当前浏览器, the local-only footer, the reset control and the old footer wording. Layout, PDF export and local UI preferences are the same in every role.
- **Gate shell:** `#sharedGate.shared-gate` is at the end of `<body>` after the dialogs and before `#toast`, hidden by default. When shown it is a fixed full-viewport (inset 0, z-index 200) paper surface, `display:grid; place-items:center; overflow:auto; padding:clamp(18px,4vw,48px)`, background `paper` `#f5f5f2` — not dark, not a scrim, no blur. Its only content is `.shared-gate-card`: role `alertdialog`, `aria-modal="true"`, labelled by `#sharedGateTitle`, described by `#sharedGateText`, `tabindex="-1"`, width `min(500px,100%)`, padding `clamp(24px,4vw,42px)`, 1px Hairline, panel radius 18px (16px at ≤760), white fill and the existing Paper sheet shadow. `:focus` has no outline; `:focus-visible` appends a 3px `rgba(0,0,0,.16)` ring to that shadow. For the offline copy it measures 500×345.4px at 1440×900 (42px padding) and 354×317.1px at 390×844 (24px padding); the single serif h1 is `clamp(27px,3vw,36px)` / 700 / 1.25 / 0.01em (36px at 1440, 28px mobile) with margin 24px 0 9px. The brand row is a 19px ink `#i-star4` star plus 星图 · 工作进展看板 in 12px / 600 / 0.04em Quiet Ink (7px gap). `#sharedGateText` is max-width 34ch, 14px / 1.75 Secondary Ink; `.shared-gate-note` follows with 24px top margin, 13px top padding, a 1px Soft Hairline top and 12px / 1.7 Quiet Ink. `#sharedRetryBtn.shared-gate-retry` uses the export-button style (outline 1px Strong Hairline, white fill, 9px radius, 7px 11px padding, 12px / 600 / 1.4 ink, hover ink/white) plus `margin-top:22px`; at ≤760px it inherits the 6px 9px padding and 11.5px label. The gate has no close button, cancel, mode switch or bypass, and no dark overlay.
- **Gate states (seven):** `connecting` — title 正在连接共享看板…, text 正在从共享服务读取最新内容。, note 共享服务运行在一台工作电脑上；电脑关机或服务暂停时，页面会暂时无法读取。, no retry. `offline` — 共享看板暂时离线 / 没有连接到共享服务。请确认工作电脑已开机并运行共享服务，然后重新连接。 / note 共享数据保存在那台电脑上；它离线时页面不会读取旧数据，也不能编辑。 / retry visible. `missing-key` — 需要完整的共享链接 / 这条地址里没有访问密钥。请向看板所有者索取带 #key=… 的完整共享链接。 / note 访问密钥只放在链接的 # 后面，不会发送给 GitHub Pages 的服务器。 / no retry. `missing-api` — 共享服务地址还没配置 / 这条链接带了访问密钥，但页面还不知道后端 HTTPS 地址。请让所有者在 config.js 里填写 apiBase 后再打开。 / note 访问密钥不要写进 config.js；那里只放隧道的 HTTPS 地址。 / no retry. `unauthorized` — 共享链接已失效 / 共享服务不接受这条链接里的访问密钥。请向看板所有者要一条新的共享链接。 / note 共享服务正在运行，只是当前密钥无效。 / no retry. `invalid` — 这次修改没有保存成功 / 共享服务拒绝了刚刚的修改。点击重新连接读取最新内容后再试。 / note 如果反复出现，请刷新页面或联系看板所有者。 / retry visible. `too-large` — 看板内容超过了大小上限 / 这次修改太大，没有保存成功。请减少节点或备注后再试；点击“重新连接”会放弃这次未保存的修改并载入共享看板上的最新版本。 / note 共享服务单次保存的看板数据上限为 1.5 MB（请求体上限 2 MB）；超限时不会自动重试。 / retry visible.
- **Gate visibility and focus:** Before showing any gate state, `showSharedGate()` closes all open native create dialogs (`nodeDialog`, `taskDialog`, `groupDialog` via `dialog.close()`): a native modal sits in the top layer above any z-index, and a blocked connection must not leave it interactive above the gate. Any unsubmitted form text in those dialogs is lost, with no draft recovery. Showing the gate then sets `inert` on `.app` and `.skip-link`; when it was hidden, the next animation frame focuses `#sharedRetryBtn` if it is visible, else `.shared-gate-card`. Hiding removes both `inert`s, and if focus was inside the gate moves focus to `#main` (`preventScroll`). `#sharedRetryBtn` is hidden for connecting, missing-key, missing-api and unauthorized; it is visible for offline, invalid and too-large. A manual click disables the button, changes its label to 正在连接… and re-enables 重新连接 when finished. The gate is an opaque cover over an inert app; it never exposes old data or an editable background.
- **Footer sync status:** `#syncStatus.sync-status` is inside `.page-foot` after `#localOnlyNotice`, with `role="status" aria-live="polite"`, hidden by default and shown only by shared init. It inherits the 11px / 1.7 Quiet Ink footer text (10.5px mobile) and tabular numerals, is inline-flex with a 5px gap, and draws a 6px circle via `::before`. `data-state="synced"` is a solid Quiet Ink dot (opacity 1); `saving` / `connecting` set opacity 1 and pulse with `sync-breathe 1.1s ease-in-out infinite` down to opacity .25 at 50%; `offline` / `missing` use a transparent fill with a 1px inset Quiet Ink ring. Copy: connecting 正在连接共享服务…; saving 正在保存…; synced 已同步 · HH:mm; offline 共享服务离线 · 修改尚未保存; missing 等待共享链接. In a view role the synced copy is 只读查看 · 已同步 · HH:mm and the offline copy is 共享服务离线 · 只读查看不可用; connecting and missing keep the base strings and saving is never entered because a view client does not queue saves. The status uses no green/red/status colour and no icon other than its dot. The local demo keeps the sync element hidden.
- **Sync protocol and merged truth:** `initSharedMode()` starts `setInterval(sharedTick, 1500)` (paused while `document.hidden`, ticking immediately on visibility), retries while disconnected unless auth failed or blocked, and listens for `online` and `beforeunload` (warns if a pending/sending save exists). Fetches are `GET /api/board` with `X-Board-Key` and `cache: no-store`; saves are `PUT /api/board` with `{baseRevision, board}`. A serialized board over 1,500,000 bytes is rejected before or after merge by `BoardTooLargeError` with HTTP 413 `board_too_large`; the request-body parser's cap is 2,000,000 bytes (HTTP 413 `request body is too large`). `share-core.js` maps any HTTP 413 to `too_large`, which sets `blockedError` and opens the too-large gate without automatic retry. The server three-way-merges against the common base: edits to different fields merge automatically; a true same-field conflict keeps the latest save and returns conflict paths. For merging, `share-core.js` flattens active and archived groups and each group's active and archived tasks into keyed collections carrying an internal `__location` field, merges, then splits them back and strips `__location` from conflict paths; a stale local task edit plus a concurrent remote task archive resolves to one archived task with the edit preserved, and a stale local group-summary edit plus a remote group archive resolves to one archived group with the edited summary (no duplicate ids or 400). The client shows 有同时修改的内容，已采用你刚才保存的版本 for save conflicts or 有协作者同时修改了同一内容，已采用最新保存的版本 for poll conflicts; 已保存到共享看板 appears only when that save has no conflicts. Immediately after adding a node or dragging, the shared toast is 节点已创建 · 正保存到共享看板 / 节点位置已保存 · 正保存到共享看板; the successful server acknowledgement may then replace it with 已保存到共享看板. During a remote update the active field's value, focus and selection/caret are captured and restored after render: a preserved typed value announces 共享看板已更新，正在输入的内容已保留; if the remote board removed the node/group being edited it can be lost with 共享看板已更新；你刚才编辑的节点或分组已被移除. A stale 409 response carrying the latest board adopts it, clears pending edits and toasts 共享看板已被大幅更新，刚未保存的修改没有提交. A failed fetch/save sets the footer to offline and shows the gate. Ordinary network failures keep pending edits in memory and retry automatically or through 重新连接. Server-rejected `invalid` and oversized `too_large` boards set `blockedError`, skip automatic retry, and show their gates; choosing 重新连接 there clears `pendingBoard`, discards the rejected unsaved edit, reloads the latest server board and re-enables editing. Both roles poll and render remote updates; a view client never queues a save and never captures an active field. `GET /api/board` refreshes `role`; if a save ever receives 403 `read_only`, the client sets role to view, drops `pendingBoard`, applies read-only chrome, hides the gate, sets the status to synced and toasts 这是只读链接，不能保存修改. There is no WebSocket.

### Read-only link view

Read-only is a link capability, not a second screen: `GET /api/board` returns `role: "view"` for the view key, and the same `app.js` renders the same board and layout after `isReadOnlyView()` becomes true. `applySharedRoleChrome()` / `applyReadOnlyUi()` run at bootstrap, on role changes and after every `renderAll()`, so re-renders cannot restore edit affordances. `html.is-readonly` is the CSS hook. No overlay, new palette, new colour token or alternate breakpoint is added.

- **Hidden or disabled:** `html.is-readonly` applies `display:none !important` to `.rail-actions`, `.new-node-btn`, `.nav-more-btn`, `.archive-action` and `.detail-footer-actions`; `#deleteNodeBtn.hidden = true`. Archived rows themselves remain visible read-only, just without 恢复 / 删除 actions. `applyReadOnlyUi()` sets `readOnly = true` on `#groupSummary` and every `[data-node-field]` in the detail panel (title, 备注, links, owner, planned date); it sets all four `.status-option` buttons to `disabled`. Disabled buttons keep their soft/deep-tinted backgrounds, pressed colours and 22px circles, with hover rules neutralised so there is no edit-hover feedback; the pressed option remains legible but is no longer a click target. The native date picker indicator is hidden and edit-field hover fills/borders are removed.
- **Guards and read-only truth:** the node/task/group dialog openers and `beginNodeDrag` return early for role view; `sharedQueueLocalBoard` returns, `captureSharedActiveField` returns null, and no active-field or save toasts are produced. Both roles still poll every 1.5 seconds and apply remote board updates; selection, task/group switching, view switching and `#exportPdf` remain available. Each `GET` refreshes `role`; if a save ever receives 403 `read_only`, the client sets role view, drops `pendingBoard`, applies read-only chrome, hides the gate, sets the status to synced and toasts 这是只读链接，不能保存修改.
- **Copy and ARIA:** map legend hint becomes 只读查看 · 点击节点查看进展 (instead of 拖动节点调整位置 · 点击查看进展); the list subtitle becomes 共 N 个节点 · 只读查看，点击任意节点在右侧查看详情; empty detail copy becomes 在星图、线性进度或清单里点选任意节点，右侧会显示它的信息。 / 这个任务还没有节点。 / 这个分组还没有任务。 with no create instructions. Placeholders become 暂无分组说明 (group summary), 暂无备注 (notes) and 暂无工作链接或文字 (links). ARIA labels become 节点详情（只读） on `#detailPanel`, 分组说明（只读） on `#groupSummary`, and 节点状态（只读） on the status group. `#footNotice` reads 共享看板 · 只读查看; `.rail-demo` reads 只读查看 / 编辑请使用可编辑链接; synced status reads 只读查看 · 已同步 · HH:mm and offline reads 共享服务离线 · 只读查看不可用.
- **What does not change:** the full board remains visible (same counts, graph, linear strip, list, detail and archived rows), the view can switch 星图 / 清单 and tasks/groups and select nodes, and the topbar's 导出任务看板 PDF still prints the current group's report. ReadOnly fields remain in the tab order and their text can be selected/copied; the view is permission, not redaction or a separate read-only layout.

### Named Rules
**The Rail-Owns-the-Roster Rule.** Every group and every task is listed in the left navigation tree, and the paired 新建任务 / 添加分组 actions are the two full-width buttons stacked above the 任务分组 heading. Each active row ends in a ⋯ action menu that carries its archive and delete commands, and the 已归档 section sits at the foot of the same rail. The page head carries the editable group title/period/summary and the view switch; the topbar carries only the 导出任务看板 PDF action. The star plate carries one task heading, its completion count and 新建节点. Task selection happens only in the rail — never add task tabs, categories or creation buttons inside the plate.

**The Earned Check Rule.** A green check is earned by state, never set by hand: a task shows its 16px check only when it has at least one node and every node is 已完成 — Complete Mark on paper rows, Complete Mark on Dark inside the active ink row, the same green on archived completed tasks, with “，已完成” added to the accessible name. The check uses the done family's deep green on paper and bright green on the ink row; the same family now marks other done states, but the check itself appears only beside completed tasks. A fully complete group gets no tick, only “，全部完成” in its accessible name and the unlocked archive item. The check is recomputed from the nodes that remain on every change: creating nodes, changing a status or deleting nodes can earn or revoke it immediately; an emptied task never shows it.

**The Two-Way Archive Rule.** Archive is reversible and lives in the rail: completed tasks, and completed groups when more than one active group exists, move out of the active roster into the 已归档 section with 恢复 and 删除; restoring puts a task back in its original active group or a group back in the roster and selects it. Delete is permanent, never requires completion, and always asks through the native confirm; the last active group can be neither archived nor deleted, an empty group can be deleted but not archived, and archived items cannot be opened until restored. Archive eligibility is live: any node creation, status change or node deletion that makes a task — or its group — incomplete removes the green check and relocks 归档任务 / 归档分组; the lock is not a separate state.

**The Derived-Check-and-Clear Rule.** Node deletion is a single destructive action on the selected node only: the footer-actions row's underlined 删除节点 text button asks one native confirm, then removes that node from the task and strips its id from every remaining node's `deps`, with no rewiring or cascading delete. The next node at the same index (else the previous, else none) becomes selected and the group is touched; if no node remains the task stays as an honest 0-node state with 新建节点 in the map/list header and the empty card and map/list copy. Completion, the green check, counts and archive eligibility are always re-derived from the remaining nodes — deleting the done node(s) that made a task complete removes its tick and relocks archive; there is no undo and no separate completed flag.

**The Card-Is-the-Editor Rule.** The white detail card is the only node editor: title, 备注, owner and planned date are live fields; status is the four-button group; an unnamed plain-text work-links box sits below the two-column metadata grid. Edits auto-save on change or focus-out (blur/Tab, date changes, Enter in single-line fields, Ctrl/Cmd+Enter in the 备注 or links textareas), and the edit baseline re-arms while a field stays focused so a second date pick in the same focus session still saves. Empty title, owner or date restore their previous value with a live-region message and visible toast, save state is written only to the sr-only `#inlineEditState` live region, and content, 备注 or links edits update updatedAt only — never status or statusChangedAt. The predecessor row, visible save hint and local-only line are removed; `deps` remain data for edges and the new-node dialog. The only destructive control in this card is the quiet underlined 删除节点 text action in the right-aligned footer-actions row below the link box, guarded by native confirm (no icon, no fill); it is not an edit mode. Never add an edit-node button, edit modal, separate add-note flow or save/cancel footer.

**The Unnamed Link Box Rule.** The detail card carries exactly one work-links-or-text field, and it has no visible name: a fresh placeholder 可粘贴工作链接或文字…, an `aria-label` 工作链接或文字, and no `<label>` or field title. It is a plain 12px / 1.65 multi-line textarea, 60px to 180px of auto-grown height with internal scroll beyond 180px, maxlength 2000; its text is stored as typed (trimmed on commit) in `node.links`, defaults to '', and saves on blur/Tab without touching status clocks or the map/linear mirrors. It never parses, linkifies, validates or shortens URLs. Beneath it a single right-aligned 删除节点 text action is the only footer content; the card has no predecessor row, no visible hint line and no local-only footer text. Save state lives only in the sr-only live region and a toast (节点内容已保存, or the restore/cancel messages), never a visible line.

**The Editable Summary Rule.** The group summary is an auto-growing textarea directly under the title, not static prose: it has no visible label, only the placeholder 写一句话说明这个分组… and `aria-label` 分组说明（可直接编辑）, transparent and borderless at rest, 7px radius, 70ch cap, maxlength 240 and a 26px minimum height. `autoGrowGroupSummary()` sets height from `scrollHeight + 2` (min 24); `change`/`focusout` and Enter (without Shift) commit the trimmed value to `group.summary`, mark the group updated 刚刚, save via `saveState()` (`starmap-demo-v5` in local demo; shared queue in shared mode), redraw the overview and toast 分组说明已保存; Shift+Enter inserts a newline, Escape restores the previous value, blurs and toasts 修改已取消. There is no visible Edit button or field label, and the removed 本周重点 line is not replaced.

**The Print-Snapshot Rule.** Export is a browser print view, not a server-written file. The topbar has exactly one action, 导出任务看板 PDF; `renderPrintReport()` builds `#printReport` for the current active group's active tasks only (archived groups and tasks excluded), with group name, period, live summary, progress, four-state counts and per-task tables of 节点/备注/工作链接, a soft-tint status badge, owner, due date and 创建/更改 times. `@media print` sets A4 landscape, 11mm 12mm margins, hides everything except the report and preserves colours with `print-color-adjust: exact`. `exportBoardPdf()` calls render then `window.print()`; `beforeprint` regenerates it for Ctrl/Cmd+P. The saved PDF is a snapshot — later edits do not update it — and the report is table-only, not a rendering of the star map or linear strip.

**The Todo-First Rule.** Every task node starts at 待开始: the seeded demo, new nodes and both new-task templates create only todo nodes, and the new-node dialog offers no status selector. Status changes only when the owner presses one of the four status buttons in the card, which stamps statusChangedAt and moves the lower linear time; no content field or data default changes status.

**The Two-Times Rule.** Every node keeps two clocks with two owners: 创建 YYYY-MM-DD HH:mm (createdAt) is fixed at creation and printed above the linear rule; 更改 YYYY-MM-DD HH:mm (statusChangedAt) sits below it and moves only on a status-button press, mirrored by the card's 状态更新于 … line. Editing title, 备注, links, owner or planned date only writes updatedAt — never either status time or the creation time.

**The Space-and-Sequence Rule.** One task appears in two readings: the star plate arranges its nodes freely with curved dependencies; the linear strip repeats the same nodes in task order on one 2px ink line, with the node name and 创建 time above the line and the 更改 time below it. Selection and status stay synchronised across plate, strip, card and list; the strip centres its selected step inside its own scroller, uses viewport-clamped column widths, reveals its arrow controls only when it overflows, and hides the line when there is only one node. The strip is for reading and selecting only, never for dragging or reordering.

**The Immediate-Inversion Rule.** The four quick-status options use their own status families. Inactive options are soft-tint buttons with deep-status labels, a state-matched border and paper-tone status circles; the active option is a solid deep-status button with a white 600 label and the night-tone circle. Every node opens with 待开始 active in its deep ink-amber; selecting another status applies immediately, stamps 状态更新于 with the current time everywhere it is shown, moves the lower linear time, and updates every mirror — there is no Apply step.

**The Drag-Is-Layout Rule.** Node position is authored directly on the star plate by dragging the node itself, with no handle. The node follows the pointer, edges redraw live, the dropped node is selected, its position is saved for the current breakpoint's coordinate system (local demo: localStorage; shared mode: the server board), and the UI confirms "节点位置已保存 · 仅保存在此浏览器" in the local demo or "节点位置已保存 · 正保存到共享看板" in shared mode (a conflict-free server acknowledgement may then toast 已保存到共享看板). Status and content changes never reshuffle coordinates.

**The Shared-Work-Hours Rule.** Shared mode is optional and configured, not a screen toggle: `window.STARMAP_CONFIG.apiBase` in `config.js` (public; no secret) sends the GitHub Pages front end through an HTTPS tunnel to a local Node 22.13+ / SQLite service on the owner's work PC; the secret rides only in the link fragment (`#key=…`) and is sent as `X-Board-Key`. While that PC is online, holders of the editable link can view and edit the same board, while holders of the view-only link can read that live board without edits — one board, never a second boss view. After hours the PC may be off and the board is unavailable; do not promise cloud backups, accounts, per-person permissions, rate limits or always-on availability; access is only the two link-level capabilities (edit and view-only). The local demo (`apiBase: ""`, no key) remains the default zero-dependency mode using `starmap-demo-v5`.

**The Link-Is-the-Capability Rule.** Shared access has exactly two link-level capabilities and no accounts. The editable link (`server/data/access-key.txt` / `edit-link.txt`; unchanged from earlier rounds, with legacy `share-link.txt` still editable) can view and edit. The view-only link (`server/data/view-key.txt` / `view-link.txt`; auto-generated 28-byte base64url, distinct from the edit key) can view. `GET /api/board` returns `role: "edit" | "view"` from constant-time key comparison and the same board; unknown keys are 401. Edit may GET/PUT `/api/board` and GET `/api/revisions`; view may GET `/api/board` only — its PUT and `/api/revisions` return 403 `read_only`, so CSS and hidden controls never stand in for the server boundary. The keys rotate independently, with no per-person identities, audit, link expiry or granular revocation; anyone with the editable link can edit and anyone with the view link can read while the PC is online.

**The Read-Only-Same-View Rule.** A view link renders the same live board, layout, palette, navigation, selection, polling and PDF export — never a second screen, boss view or cached copy. Editing affordances disappear or disable: `html.is-readonly` hides `.rail-actions`, `.new-node-btn`, `.nav-more-btn`, `.archive-action` and `.detail-footer-actions`; `#groupSummary` and every `[data-node-field]` (title, 备注, links, owner, planned date) are readOnly; all four status buttons are disabled yet keep their deep/soft/pressed status colours; the delete action is hidden; dialogs and dragging are guarded, and view never queues saves or captures an active field. Copy and ARIA follow the role (只读查看 · 点击节点查看进展; 共 N 个节点 · 只读查看，点击任意节点在右侧查看详情; 暂无备注 / 暂无工作链接或文字 / 暂无分组说明; 只读查看 / 编辑请使用可编辑链接; 共享看板 · 只读查看; 只读查看 · 已同步 · HH:mm / 共享服务离线 · 只读查看不可用; 节点详情（只读）, 分组说明（只读）, 节点状态（只读）). ReadOnly fields remain keyboard-focusable and readable; this is permission, not redaction. If a save ever receives 403 `read_only`, the client reverts to view, drops `pendingBoard`, hides the gate, sets synced and toasts 这是只读链接，不能保存修改.

**The Connection-State-Has-No-Data Rule.** When shared mode is active and not connected, the board is never shown: `showSharedGate()` first closes any open node/task/group native dialog (a native modal sits in the top layer above any z-index), then shows `#sharedGate`, a full-viewport opaque paper surface with a white alertdialog card, and makes `.app` plus `.skip-link` inert beneath it. Connecting shows only 正在连接共享看板… and no retry; offline, invalid and too-large show the appropriate message and 重新连接; missing-key, missing-api and unauthorized explain the fix and hide retry. Never show stale local demo data, a cached read-only board, an editable background or a dismiss control; focus enters the gate (retry if visible, else the card) and returns to `#main` when a successful connection hides it. A view-only link is a live server capability, not a cached snapshot; with the PC off it is unavailable too.

**The Sync-Truth Rule.** Shared-only chrome must tell the truth about persistence without borrowing status colour: `#syncStatus` (role=status, aria-live=polite) sits in the footer only in shared mode and pairs a 6px Quiet Ink dot with exact copy — connecting 正在连接共享服务…, saving 正在保存…, synced 已同步 · HH:mm, offline 共享服务离线 · 修改尚未保存, missing 等待共享链接. For a view link, synced is 只读查看 · 已同步 · HH:mm and offline is 共享服务离线 · 只读查看不可用; connecting/missing keep their base copy and view never enters saving. A solid dot means synced, pulsing opacity means connecting/saving, hollow inset ring means offline/missing; never green/red/status hues. A failed save must show offline and gate the app; never say saved before the server acknowledges, never silently discard pending edits: ordinary failures keep them in memory for automatic retry, while an explicit 重新连接 from the invalid or too-large gate discards the rejected pending edit after warning copy. Shared mode replaces the local-only footer/rail copy, hides `#resetDemo`, and never writes `starmap-demo-v5`.

**The Three-Way Merge Rule.** Shared sync polls about every 1.5 seconds while the page is visible and saves the whole board with the last server `baseRevision` (PUT). The server three-way-merges against the common base: different fields merge automatically; true same-field conflicts go to the latest save and report `conflicts`, producing a toast rather than a silent overwrite. Archive/restore is merged in one identity space: active + archived groups, and each group's active + archived tasks, are flattened into keyed arrays carrying an internal `__location`, merged, then split back with `__location` stripped from both data and conflict paths. A stale local task edit plus a concurrent remote task archive therefore leaves one archived task with the edit preserved, and a stale local group-summary edit plus a concurrent group archive leaves one archived group with the edited summary (no duplicate ids, no 400). Remote updates re-render other regions but preserve the active field's text, focus and selection/caret; if a remote deletion removes the node or group being edited, that in-progress text may be dropped with a toast. Ordinary failed saves queue in memory behind the offline gate and retry on reconnection; invalid or too-large boards set blockedError, skip automatic retry, and manual 重新连接 clears `pendingBoard`, discards the rejected edit, reloads the latest server board and re-enables editing. A view-role client runs only the poll path and never PUTs. There is no WebSocket or durable offline outbox.

## Do's and Don'ts

### Do:
- **Do** keep paper, ink and neutral grey as the base, and use hue only through the four status families — done green, doing orange, blocked red, todo yellow — applying each family's deep ink, bright accent, fill and soft tint only to that status; reserve the 135° diagonal hatch exclusively for 需关注 (attention).
- **Do** keep the rail, linear panel, list and detail card white, and keep the star-map plate as the only large dark surface.
- **Do** keep 新建任务 and 添加分组 as the two full-width stacked actions at the top of the left rail, above the 任务分组 heading; keep every group's task list visible behind its star mark and static down-chevron, and switch tasks only there — one task name and one completion count in the plate header.
- **Do** create every node at 待开始 — seeded nodes, new nodes and new-task templates alike — leave the new-node dialog without a status selector, and let the four quick-status buttons be the only way to change status.
- **Do** earn the green check from state: show it in the rail (and on archived completed tasks) only when a task has at least one node and every node is 已完成, using Complete Mark on paper rows and Complete Mark on Dark inside the active ink row, keeping the 16px check aria-hidden and appending “，已完成” to the task's accessible name; add “，全部完成” to a fully complete group's aria-label only as text, with no group tick.
- **Do** give every active task and group row a 26px ⋯ trigger (aria-haspopup, aria-expanded, aria-controls) opening the non-modal 216px action popover below-right, clamped within 8px and flipped above when needed; focus its first enabled item on open, close on Escape with focus restored, outside click, any scroll or drawer close, and explain every disabled archive with its own note.
- **Do** make archive two-way and delete explicit: 归档任务 only when the task is complete, 归档分组 only when every task in it is complete and another active group remains, restore without a confirm (back to the original group/roster, selected, check intact), and permanently delete only after the native confirm — never remove the last active group, allow deleting an empty group but not archiving it, and keep archived rows at the rail foot with 恢复 / 删除 and their source/count meta.
- **Do** keep two clocks visibly separate: 创建 YYYY-MM-DD HH:mm above the linear rule (createdAt, fixed) and 更改 YYYY-MM-DD HH:mm below it (statusChangedAt, moved only by a status button), with the card's 状态更新于 line mirroring the latter. Editing title, 备注, owner, planned date or the work-links box updates updatedAt only.
- **Do** make 备注 a directly editable, visibly labelled field in the white card — label 备注, placeholder 填写这个节点的备注…, blur auto-save — keep the remark in the existing desc field, and never add a separate 添加备注 button, note modal, timeline or notes list.
- **Do** keep the work-links field anonymous and plain: no visible label or field name, only placeholder 可粘贴工作链接或文字… and `aria-label` 工作链接或文字; 60–180px auto-grow with internal scroll beyond 180, maxlength 2000, stored as plain text in node.links (trimmed on commit), saved on blur/Tab without touching clocks, never linkified, validated or shortened — and no visible save-state line; use the sr-only live region and toast.
- **Do** pair every state with its large circular status icon, contrasting inner glyph and Chinese label outside the node (with a smaller copy of the same circle inside list badges); never rely on colour alone.
- **Do** show the four status families consistently across every representation: yellow/orange/green progress fills with a red hatch for blocked; bright circular status icons and labels on the night plate; bright solid/dashed edge strokes and matching arrowheads; paper-tone status circles in list/badges/linear markers and night-tone circles on the active status button; deep-status labels for the four overview counts (需关注 bold and underlined); soft-tint badges and inactive status buttons; red-hatched attention box and print status pills. Keep inner glyph (check, play triangle, exclamation, centre dot), text label, dashed todo borders and background hatch as non-colour cues everywhere.
- **Do** draw all four status icons as the same large filled circle (SVG viewBox 24×24, r=10) with a distinct high-contrast inner glyph, and keep them prominent: map 28px (26px mobile), legend 22px, overview count 21px (18px mobile), status buttons 22px, linear 26px in a 28px white disc, desktop list node links 22px, desktop badges 18px, attention 22px; mobile list node icons are 22px (including the nested badge icon via `.ml-node-btn .star-mark`). Never give a status an outer star polygon, diamond hatch, dashed outer ring or orbit animation.
- **Do** keep the four quick-status buttons always visible, make a change apply immediately, show the full 状态更新于 YYYY年M月D日 HH:mm time above the node title, and let a click on a status while 备注 is still focused save the remark first and then switch the status.
- **Do** keep the card directly editable in place: live title, 备注, owner, date and unnamed work-links fields with visible hover/focus borders, blur/Tab auto-save through change/focus-out, a baseline re-armed while a field stays focused so repeated date picks in one session save, restored empty required values (toast + sr-only live region) — but no visible inline save-state line and no old local-only footer text.
- **Do** keep the linear progress strip directly under the star-map row in chart view as the auto-height last workspace row, its bottom flush with the workspace above the footer, with one 2px ink line through the circular status markers, each node's name and 创建 time above the line, the 更改 time below it, a double-ringed and underlined selected step that stays in sync with the map, card and list, auto-centring inside the strip's own scroller, header arrows only when it overflows (disabled at their ends), and no line when there is only one node.
- **Do** let the rail, detail column, display type, chart minimum height, linear columns and spacing follow their clamp() bounds — rail `clamp(216px, 17vw, 280px)`, detail `clamp(304px, 25vw, 388px)`, h1 `clamp(29px, 2.5vw, 42px)`, chart min `clamp(296px, 34vh, 430px)`, linear step `clamp(118px, 9.3vw, 148px)`, left gutter `clamp(12px, 1.95vw, 32px)` and right gutter `clamp(10px, 1.4vw, 24px)` — and keep the 1160px / 980px / 760px ladder; on desktop chart view let the star plate and card absorb the remaining height with the linear strip docked at the workspace bottom, and keep the one-screen fits at 1440×900, 1920×1080 and 1280×800.
- **Do** keep nodes freely draggable by pointer or touch with live edges, no drag handle, breakpoint-specific saved positions (`pos.w` / `pos.m`) and a save confirmation; the default local demo stores board state under `starmap-demo-v5` only, while shared mode routes the same `saveState()` through the shared API and never writes that key.
- **Do** set group titles, map task names, panel/list/dialog headings, the editable node title and the headline percentage in Noto Serif SC, and controls, other fields, labels, metadata and both time labels in Noto Sans SC, with tabular numerals for changing figures and both linear timestamps.
- **Do** preserve the 2px focus outline at 3px offset (ink on paper, white on the night plate), the white inset −2px focus outline on the active task row and its ⋯ button, native dialog semantics, reduced-motion overrides, aria-pressed selection states and the skip link.
- **Do** label synthetic data wherever it is shown — "Sample data" / 示例数据 on the overview tag and plate label. In the local demo keep 静态演示 and 演示数据 · 仅保存在当前浏览器 in the rail footer, 改动仅保存在当前浏览器，不会同步给持有链接的人 in the page footer, `#localOnlyNotice` and `#resetDemo`. In shared mode show 共享看板 / 改动实时保存给所有访问者 in the rail, replace the footer notice with 共享看板 · 改动实时保存并同步给所有访问者, hide `#localOnlyNotice` and `#resetDemo`, and keep `#syncStatus` truthful. The detail card itself carries no hint line in either mode.
- **Do** keep node deletion guarded, single and derived: the selected node goes only from the footer-actions row's underlined 删除节点 text action after the native confirm (naming the node, and for the last node, the now-empty task); remove its id from every remaining node's `deps`, select the next node at the same index else the previous (else no selection), touch and save (v5 in the local demo; the shared queue in shared mode), toast 节点已删除, and let completion, the green check, counts and archive eligibility recalculate. A 0-node task must stay an editable active task with 新建节点 at hand, not be auto-deleted.
- **Do** let empty groups, empty tasks and empty cards tell the truth: an empty group points to the rail's 新建任务; a 0-node task keeps 新建节点 in the map/list header, shows 这个任务还没有节点 on the map, in the list and as 还没有节点 in the card, and points to its task ⋯ menu for removal instead of inventing placeholder nodes or fake progress.
- **Do** make the group summary directly editable as an auto-growing, unlabeled textarea under the title (placeholder 写一句话说明这个分组…, aria-label 分组说明（可直接编辑）, maxlength 240): commit trimmed text on blur/Enter to group.summary, set updated 刚刚, save via `saveState()` (`starmap-demo-v5` in the local demo; shared queue in shared mode) and toast 分组说明已保存; allow Shift+Enter newlines and Escape cancel (修改已取消); never bring back 本周重点 or hide the value behind an Edit button.
- **Do** keep export print-first and honest: the topbar has only the 导出任务看板 PDF outline button with download icon; it builds `#printReport` for the current active group's active tasks only — group name/period/summary, overview and four-state counts, one five-column table per task (name, 备注, each links line, soft-tint status badge, owner, due date, 创建 + 更改 compact times) — then calls `window.print()`; Ctrl/Cmd+P uses the same report through `beforeprint`. A4 landscape, excluded archived items, table-only snapshot; the user saves the PDF from the browser print dialog.
- **Do** make shared mode optional and configuration-driven: public `apiBase` in `config.js`, the key only in the URL fragment and sent as `X-Board-Key`; keep the backend loopback-bound behind an HTTPS tunnel, keep `server/data/` gitignored, and never describe it as cloud/always-on or add accounts, per-person roles, member permissions, cloud backups or a UI mode switch. Access is the two link-level capabilities: editable and view-only.
- **Do** replace the page with the full-viewport paper gate whenever shared connection state has no valid board, making `.app` and `.skip-link` inert; use a white alertdialog card, optional retry only for offline/invalid/too-large, exact state copy, focus into the gate and back to `#main` when hidden. Close any open node/task/group native dialog first so no top-layer modal remains interactive above the gate; unsubmitted dialog text is lost. Never show cached data, a read-only snapshot or a dismiss path.
- **Do** keep the shared footer truthful with `#syncStatus` (role=status, aria-live=polite): Quiet Ink dot and text only, solid when synced, pulsing while connecting/saving, hollow when offline/missing, exact copy, never a status colour and never 已同步 before server acknowledgement. Preserve the active field's value, focus and caret across remote polls; merge different fields and archive/restore in one `__location`-keyed identity space, announce same-field conflicts and remote deletions with toasts, and keep ordinary pending edits in memory for retry behind the gate. Treat `invalid` and `too_large` as blocked errors: skip automatic retry, and discard the pending edit only through an explicit manual 重新连接 that reloads the latest server board.
- **Do** enforce the shared link capability on the server, not only in CSS: two distinct keys derive `role: "edit" | "view"` from `X-Board-Key`; edit may read/write `/api/board` and read `/api/revisions`, while view may GET `/api/board` only and receives 403 `read_only` on PUT and `/api/revisions`; return the role with the same board and never add accounts, per-person roles, audit, expiry or granular revocation. Keep the existing edit key, generate a separate 28-byte base64url view key, and rotate each key file independently.
- **Do** render a view link as the same live board in read-only mode: add `html.is-readonly`, hide `.rail-actions`, `.new-node-btn`, `.nav-more-btn`, `.archive-action` and `.detail-footer-actions`, make `#groupSummary` and all node fields readOnly, disable the four status buttons while preserving their coloured pressed look, guard dialogs/drag and `sharedQueueLocalBoard`, set the ARIA labels and placeholders to their 只读 forms, switch legend/list/footer/rail/sync copy as listed, and keep task/group/view switching, selection, polling and PDF export. If a save ever receives 403 `read_only`, revert to view, drop pending edits, hide the gate, set synced and toast 这是只读链接，不能保存修改.
- **Do** reset the page to the top (`window.scrollTo(0, 0)`) after selecting a task or group from the ≤980px drawer, so the new map starts below the sticky topbar instead of under it.

### Don't:
- **Don't** use colour outside the four semantic status families, add gradient text, decorative gradients, coloured glows or another large dark decorative surface, or treat a status hue as decoration or a fifth state; keep group headers, dialogs, menus, toasts and base chrome neutral, and never rely on colour alone.
- **Don't** reintroduce a boss/editor account switch, hidden owner-only controls or any second view of the same data; the only split is the two link-level capabilities (editable and view-only).
- **Don't** put task tabs, task categories or a completion meter inside the star-map header, and don't add task or group creation buttons to the page head or the map/list headers.
- **Don't** show percentages on rail group rows; a group header carries only its star mark, name, chevron and ⋯ action button, while the section head may show the group total.
- **Don't** show a green tick on a group header, in the map, linear strip or list, or as a fifth status, and don't mark a task complete before every node is 已完成 — the check is derived from state and is not decoration.
- **Don't** allow archiving an incomplete task or group, archiving or deleting the last active group, archiving an empty group, or opening an archived row in place; don't add a second confirm-free path for permanent deletion, and don't style archive/delete as alarm red — `.is-danger` stays plain ink.
- **Don't** delete a node without its native confirm, keep dangling deps or rewire them to a substitute, cascade-delete dependents, auto-delete a task when its last node goes, or leave a stale green check / archive-enabled task after its remaining nodes no longer satisfy completion.
- **Don't** give any node a non-todo default, add a status selector to the new-node dialog, or change status from any control other than the four status buttons.
- **Don't** let 备注, links or any content edit touch `status` or `statusChangedAt`, and don't create a second notes system: no 添加备注 button, note modal, notes timeline, notes list or notes column. 备注 is the only labelled field in the detail card; the work-links box is the one deliberately unnamed field and stays plain text.
- **Don't** add a separate 编辑节点 button, edit-node dialog, static title/备注 headings, a planned date in the linear strip, a save/cancel footer in the card, or a visible save/persistence hint line; edits happen only in the live fields and status buttons.
- **Don't** give the work-links box a visible label or field name, make its text clickable, validated or shortened, turn it into link management or a notes system, or add a second visible save-state line; keep it plain text in node.links with only placeholder, `aria-label`, the sr-only live region and toasts.
- **Don't** leave the page at its old scroll offset after choosing a task or group from the ≤980px drawer, where the new map would sit under the sticky topbar; reset to the top.
- **Don't** use the repeating diagonal hatch for decoration or for any state other than 需关注.
- **Don't** replace the four large r=10 status circles with plain undifferentiated coloured dots, a five-point star polygon, hatched diamond, dashed outer ring, orbit animation, emoji or an icon font; keep their distinct inner glyphs (check/play triangle/exclamation/centre dot) and don't drop the text labels from badges, legends or status controls.
- **Don't** turn the star plate into a column-based kanban or snap nodes to a grid; status and content changes must not reshuffle node coordinates, and the linear strip must never be draggable or reorder nodes.
- **Don't** show the linear strip's overflow arrows when the strip fits, let them scroll the page instead of the strip, or leave them enabled at the end they scroll toward.
- **Don't** replace 创建 and 更改 with one ambiguous "时间" or put the planned date back into the linear strip; keep due dates on the map-node meta and the list's 计划日期.
- **Don't** bring back wide fixed page margins or freeze the sheet: the safe area is the asymmetric clamp() pair — left `clamp(12px, 1.95vw, 32px)` and right `clamp(10px, 1.4vw, 24px)` (28.08 / 20.16px at 1440, 12 / 10px at 390), not the old symmetric 2.6px gutters or 32px / 13px margins — and there is no 1580px max-width, fixed 348px card, 78px linear column or 10–11.5px-only type ramp. Use the clamp() bounds, linear step `clamp(118px, 9.3vw, 148px)`, and the 1160px / 980px / 760px ladder.
- **Don't** stretch list view or the ≤1160px single-column flow, and don't float the linear panel above the workspace bottom or let it overlap the star map — the vertical fill belongs only to the desktop two-column chart view.
- **Don't** use `text-transform` or small caps, and don't imitate the smallest 9–11.5px metadata and time microcopy as a floor; treat it as a known comfort ceiling to improve.
- **Don't** bring back the 本周重点 line, the 复制演示链接 button or the round avatar; don't turn the summary into a modal/edit-button field or give it a visible label.
- **Don't** claim a server-side or one-click PDF download, make the print report live-updating or include archived items, or try to print the star-map/linear layout into the report; export is the browser print dialog with a current-group active-task table snapshot.
- **Don't** call the shared mode cloud sync, always-on hosting, real-time, an account system, per-person permissions or a backup; it is one optional local Node/SQLite board reachable only while the work PC and tunnel are awake, with two link-level capabilities (editable and view-only). The default demo stays browser-local under `starmap-demo-v5`; shared mode never gets a UI mode switch.
- **Don't** make the shared gate dismissible or translucent, show stale demo/cached board data or an editable background behind it, show retry for connecting / missing-key / missing-api / unauthorized, or leave an open native dialog in the top layer above the gate; don't hide the gate while pending edits cannot be saved.
- **Don't** borrow green, red or status colours for sync state, claim 已同步 before server acknowledgement, silently discard queued edits, or let a poll overwrite the field currently being typed in; conflict and deletion outcomes must be announced by toast.
- **Don't** treat the view link as redaction, a separate boss screen, a login or an offline snapshot: it reads the live same board, archived rows included (with restore/delete hidden), and can export the same PDF; readOnly fields remain tab-focusable and readable. The server's 403 `read_only` — not hidden controls — is the write boundary; never let view queue saves, capture fields or drag.
- **Don't** promise per-person identities, permission roles, audit, link expiry or individual revocation, and don't assume view links are confidential. Anyone with the edit link can edit; anyone with the view link can read while the work PC is online; keys are bearer capabilities in the URL fragment, and rotating one key leaves the other link valid.

### Known ceilings in this build (reported, not canonized)
- **Small secondary type, now including the two clocks, archive/menu microcopy and footer action.** The stylesheet carries 55 plain declarations in the 10–11.5px band — seven at 10px, twenty-one at 10.5px, twelve at 11px and fifteen at 11.5px — plus 23 font-size clamp() ramps (print-only point sizes are excluded). The linear `创建` / `更改` labels remain the smallest: `clamp(9px, 0.76vw, 10.5px)` (10px at ≤760px), resolving to 9px between roughly 761px and 1184px. Round 6 adds archive names at `clamp(11.5px, 0.86vw, 12.5px)`, archive meta at 10px, archive 恢复 / 删除 at 10.5px / 1.4, menu heads at 10px and menu hints and notes at 10.5px; the 备注 label remains 10.5px / 600. Round 7's 10.5px / 1.5 underlined 删除节点 action remains in the footer-actions row, and the two 11.5px empty-task row styles remain in the desktop/mobile lists. Round 8 adds the unnamed work-links textarea at 12px / 1.65 and removes the old inline-edit note. Round 9 adds the 11.5px mobile export-button label and point-based print table copy. Round 10's circular icon change adds no type; round 11 adds shared gate copy (12–14px and a 27–36px title clamp) and the footer sync status inheriting the footer's 11px / 10.5px, so the plain 10–11.5px band stays at 55 and clamp ramps rise to 23. This is a legibility ceiling, not a target for new screens.
- **Token fragmentation.** The stylesheet carries 134 hex-colour occurrences resolving to 66 distinct hex literals, 35 literal `rgba()` occurrences (24 distinct), 55 border-radius declarations with 22 distinct values, and 145 font-size declarations of which 23 are clamp() ramps. `--night-hover` and `--status-blocked-fill` are declared with zero `var()` references, and the small button variant is unused. `app.js` adds 20 hex-literal occurrences (13 distinct: eight status fill values, white and ink, plus the dark inner-glyph shades `#2a0808`, `#3a2a00` and `#5e4000`) for the status palettes and sky. The four status families are intentional semantic tokens, not drift; the remaining one-offs, literal mid-greys, status-border blends and dormant declarations are reported rather than promoted. Round 7 reuses `#a3a39d` for the delete underline; round 8 splits the gutter into `--page-gutter-left`/`--page-gutter-right` and adds the `link-field` token; round 9 adds 16 status tokens (46 custom properties total) and the `group-summary` / `export-button` typography tokens. Round 10 removes the orbit animation and old shape-icon rules: CSS hex/font-size totals hold at 134/66 and 140/22, `rgba()` falls to 34/23 and border-radius to 52/22; the larger circle palettes add literal glyph shades in `app.js`. Round 11 adds no colour or custom-property tokens (46 root properties remain), only three radius declarations (18px, 16px and 50% values already present), five font-size declarations with one new clamp, and the `rgba(0,0,0,.16)` gate focus ring; CSS totals move to 35/24 `rgba()` and 55/22 radius, 145/23 font-size, while `app.js` stays at 20/13. The literal counts include the per-status borders and hatch blends listed in Colors.
- **Pointer/touch-only node positioning.** Dragging is implemented with Pointer Events for mouse, pen and touch; there is no keyboard command or accessible alternative for moving a node. Keyboard users can tab to nodes, select them from the map, the linear strip or the list and switch statuses, but they cannot author node coordinates without a pointer. This is an accessibility ceiling, not a design rule.
- **Compact touch targets and the inline date.** Rail actions are `clamp(35px, 4vh, 40px)` tall (35–40px), dialog icon buttons 34px, the mobile menu 36px, quick-status options `clamp(32px, 2.6vw, 38px)` (35px on mobile), the linear overflow arrows 24px squares, and the inline owner/date fields `clamp(26px, 2.1vw, 30px)` high. Round 6 adds the ⋯ action triggers at 26px squares (16px glyph), the archive 恢复 / 删除 text buttons at about 22.7px tall with 10.5px labels and 4px padding, and popover items at 32.1px tall without a hint or 48.3px with one — all below comfortable touch height. Round 7 adds the 删除节点 text action at 42×15.75px (10.5px type, 0 padding, underline), also below comfortable touch height. Round 9 adds the topbar export button at about 32.8px tall (30.1px at 390) and the one-line group summary textarea at 28px at 1440 (26px minimum). The planned date is a native date input rendered at 11.5px (11px mobile, 10.5px at ≤380px) inside the half-width metadata column, so its picker ergonomics and localised display depend on the browser and OS. Repeated date changes within one focus session now commit and save via the re-armed baseline; the remaining concerns are touch comfort and picker consistency.
- **280px floor.** Tested layouts are free of horizontal page overflow from 320px through 1920px. At a 280px viewport `document.documentElement.scrollWidth` is 287px (7px overflow): the final `待开始` label in the four-column overview count row extends past the viewport (`count-label` right edge ≈286.5px); the larger 18px mobile count icons widen the row further than round 9. Treat 320px as the supported floor until that row wraps; this is not a layout rule.
- **Rail-only recovery for empty groups.** After 添加分组, the empty map, empty card and empty list only point to the rail's 新建任务; there is no in-panel create button. At ≤980px the drawer closes after group creation, so a narrow-screen owner must reopen the drawer before adding the first task. (An empty task is different: its map/list header keeps 新建节点.) This is a deliberate rail-owned flow, recorded here as a friction ceiling rather than a reason to add a second creation surface.
- **Static group chevron.** Every group header carries an aria-hidden down-chevron, but the tree is always expanded: there is no collapse state or toggle, and clicking the group header selects that group. The glyph reads as an expand/collapse affordance without the matching behaviour; it is not canonized as a toggle rule.
- **Native confirm for irreversible deletion.** All five permanent-delete paths (selected node, active task, active group, archived task, archived group) call the browser's `window.confirm` with the item name and consequences; cancel leaves state intact. The node path has two wordings — the general dependency warning and the explicit last-node warning that the task will become empty. It is a native browser sheet, not the styled `<dialog>` system, so its chrome and copy cannot be branded, and there is no undo because deletion is permanent.
- **Non-modal action popover.** The task/group menu is a fixed `<nav>` popover, not a modal dialog: there is no focus trap and no inert background, and it closes on outside click, any capturing scroll event and Escape (which returns focus to its trigger). It is 216px wide and opens only from the ⋯ button on an active row; archived rows carry inline 恢复 / 删除 instead. Because it sits outside the rail to escape its overflow hidden, JavaScript must clamp and flip it within the 8px viewport inset.
- **Incomplete items can still be deleted.** Archiving is gated by completion, deletion is not: 删除任务 (and 删除分组 outside the last active group) remain enabled for incomplete items and open the native confirm after the hint. The disabled archive note says so explicitly, but an irreversible delete of unfinished work is only one menu click plus one browser confirm away.
- **Last-group and empty-group asymmetry.** The last active group can be neither archived nor deleted — both items are disabled with the note 至少保留一个进行中的分组。 even when the group is complete, and its disabled archive item still shows the generic restore hint. An empty group can be deleted (after confirm) but not archived (disabled note 分组内所有任务完成后可归档。).
- **Group completion has no visual tick.** Only task rows and archived completed task rows get the green check. A fully complete group has no visible completion mark of its own; the only signals are the “，全部完成” text in its button's accessible name and the unlocked 归档分组 item. Sighted users must open the group menu to see that completion unlocked anything.
- **Archived items cannot be opened while archived.** The 已归档 rows show only name, source/count meta and 恢复 / 删除; an archived task or group cannot be previewed or edited in the map, card or list until restored, and restoring changes the current selection. Archived tasks that belong to an archived group are only summarised in that group's meta (“含 n 项已归档任务”) and are not listed separately until the group is restored.
- **Node deletion is one selected node at a time.** The only node-delete control is the footer-actions row's underlined 删除节点 text button below the link box; there is no node-row ⋯ menu, multi-select, bulk delete, undo or trash. It acts only on the currently selected node, is 42×15.75px (10.5px text, 0 padding), and asks the native confirm. Only selecting another node changes the target.
- **Dependencies are stripped, not rewritten.** The node leaves `task.nodes` and its id is filtered from every remaining node's `deps`; its own predecessor list disappears with it. Dependents lose that reference and may become roots — there is no substitute-predecessor picker, graph repair or cascade delete. With 引导原型 deleted, the task goes 8→7 nodes and 9→6 edges, the group total 17→16, selection moves to 入口设计 (`n-entry`), and the two dependents 引导文案 and 埋点方案确认 lose the reference (dependency sum 9→6).
- **Deleting the last node leaves a 0-node task.** This is explicitly allowed after a last-node warning. The task stays active, never counts as complete (`taskIsComplete` requires at least one node), loses its green check and archive eligibility, hides the linear strip, shows 还没有节点 in the card and 这个任务还没有节点 in the map and list, and keeps 新建节点 in the map/list header; its task ⋯ menu still offers 删除任务. At 1440×900 the map/card first row grows to 612.6px (header 47.7px, centered empty message 562.9px) while the page still fits 900px. A fresh node returns the task as 待开始 with new now stamps.
- **The work-links box has no visible name.** By the owner's explicit “不需要写名字”, `#nodeLinkInput` has no `<label>`, field title or visible name; after typing, the placeholder disappears and only the `aria-label` 工作链接或文字 remains for assistive technology. It is plain text: URLs are never linkified, clickable, shortened, validated or opened, multi-line URLs are stored verbatim (trimmed) in `node.links`, max 2000 characters, with no undo. It auto-grows from 60px to 180px and scrolls internally past 180px; at 320×720 its presence makes the detail card 378.36px and the page 1,813px tall. The field sits between the metadata grid and the footer-actions row.
- **Card save feedback is screen-reader-first only.** `#inlineEditState` is a 1×1 clipped `sr-only` live region with no initial text (the visible line is removed). Sighted users see state only through transient toasts: 节点内容已保存 after a committed change, restore messages such as 名称不能为空，已恢复, or 修改已取消; there is no persistent visible “saved” state, no “仅保存在此浏览器” line inside the card, and no visible typing indicator. Live-region updates (正在编辑…, 已保存 · HH:mm, 修改后自动保存) are announced to assistive technology but are not visible. In the default local demo the rail footer and page footer keep their page-level local-only notices; shared mode replaces them with shared copy and the sync status (see Shared mode).
- **PDF export is a browser print snapshot, not a server file.** 导出任务看板 PDF calls `renderPrintReport()` and `window.print()`; the user must choose “另存为 PDF” in the browser dialog. There is no automatic file write, download or cloud PDF, and paper size, margins, background graphics, headers/footers and total page count depend on the print settings. The sample `docs/task-board-export-sample.pdf` is one two-page A4-landscape output.
- **The print report is current-group, active-task, table-only.** `#printReport` is rebuilt from the currently selected active group only; archived groups and archived tasks are excluded, and the report contains no star map, edges, linear strip, menus or editable controls. It has the group name/period/summary, overview and four-state counts, then one five-column table per active task (节点/备注/工作链接, 状态, 负责人, 计划日期, 创建 + 更改). It is regenerated on export and `beforeprint`; a saved PDF is a static snapshot and never live-updates. The initial group yields 3 tasks and 17 rows; an empty task prints 这个任务还没有节点。 and an empty group 这个分组还没有任务。
- **The group summary is an unlabeled auto-growing field.** It has no visible label or Edit button: only the editable text, placeholder 写一句话说明这个分组… and `aria-label` 分组说明（可直接编辑）. It is capped at 240 characters, grows by `scrollHeight + 2` from a 26px minimum (28px at 1440×900, 50px for two lines), and has no undo beyond Escape restoring the pre-focus value. Its field is a 28px-tall hit target on desktop.
- **Status colour is now central but remains only a cue.** Done green, doing orange, blocked red and todo yellow speed up reading, while the inner glyphs, labels, dashed todo borders and red background hatching remain redundant encodings. Axe contrast was retuned in round 9 (done-soft lightened to pass) and re-scanned after the round-10 icon enlargement: desktop initial, blocked, done and list with circular badges, plus mobile initial and blocked, returned zero violations. The palette is now wider and `status-blocked-fill` is a declared unused token; the progress, badge and attention hatches still rely on literal pale-red blends rather than that fill.
- **All status icons now share one circular silhouette.** The outer shape no longer distinguishes states: colour, the inner glyph and the adjacent Chinese label do. At the 18px desktop-badge size the scaled inner glyphs are small — the play triangle is about 5.1px wide, the exclamation about 5.1px tall with a 2.1px dot, and the todo centre dot about 3.9px across. At ≤760px the `.ml-node-btn .star-mark` rule (22px) also enlarges the nested badge icons and the mobile list's fixed grid track remains 18px, so the 22px icon overhangs its track by 4px (no page overflow at 390); the badge/pill itself is still readable via its text label. The four filled discs are also more prominent than the previous mixed silhouettes: they repeat across map, counts, legend, active button, linear strip and badges, so the page carries more saturated colour area. The outer disc has no stroke; the inner glyph strokes stay thin relative to the r=10 fill, and `todo` is now a filled yellow circle rather than a dashed ring.
- **Status-icon motion is now only colour/scale.** Round 10 removes the doing-star orbit entirely, including its reduced-motion override; there is no rotation, pulsing or orbiting on any status icon. Reduced-motion still covers the other animations (chart reveal, edge flow, transitions). The active edge keeps its white flowing dash.
- **Shared mode is a work-hours service, not a cloud board.** It is available only while the work PC is on, the Node 22.13+ service is running and the HTTPS tunnel is reachable; after hours the page shows the offline gate, not cached data, not a cached read-only snapshot and not offline editing. There are no accounts, logins, per-person roles, member permissions, audit, link expiry, rate limits, cloud database or cloud backup. Access is exactly two link-level bearer capabilities: the edit key (`access-key.txt` / `edit-link.txt`) can view and edit, and the view key (`view-key.txt` / `view-link.txt`) can only read while the PC is online. Server setup, GitHub Pages, tunnel and TLS are manual (docs/shared-mode.md), not automated by the app; `server/data/` (SQLite, both access keys, WAL) is gitignored and must not be committed, and each key rotates manually by its own file. There is no service worker or offline cache, so reloading offline loses in-memory pending edits.
- **Polling and same-field conflicts are approximate and sometimes lossy.** Clients poll about every 1.5 seconds (paused while hidden; no WebSocket); edit clients save the whole board with `baseRevision`, while view clients only poll and apply the result; different fields auto-merge, but true same-field conflicts use the latest save and only a toast reports the collision. A stale 409 response can adopt the server board and discard pending edits with 共享看板已被大幅更新，刚未保存的修改没有提交. If a remote update deletes the node or group currently being edited, the typed text can be dropped (a toast reports it); only the active field is explicitly preserved. Pending edits survive ordinary network failure only in page memory (with a beforeunload warning), not in a durable offline queue. Archive/restore now merges in one `__location`-keyed identity space, so a stale local edit plus a remote archive resolves to a single archived item with the edit or summary preserved — that false duplicate-id failure is no longer a ceiling.
- **Gate opening closes native dialogs and their drafts.** When a network failure triggers the gate, `showSharedGate()` closes any open node, task or group dialog before showing it. This is deliberate (a top-layer modal would otherwise remain interactive above the inert app), but any unsaved fields in that dialog are lost without a draft, prompt or recovery path; the only way to keep the draft is to save/submit before the connection fails. The gate remains non-dismissable.
- **Oversized boards are blocked and manual recovery discards the pending edit.** The server rejects a serialized board over 1,500,000 bytes (before or after merge) with HTTP 413 `board_too_large`; the request-body cap is 2,000,000 bytes. The client maps HTTP 413 to `too_large`, shows the `too-large` gate and sets `blockedError`, so polling does not auto-retry. Choosing 重新连接 clears `pendingBoard`, discards the unsubmitted oversized edit and reloads the latest server board. There is no partial save, draft persistence or retry-with-same-payload path, and the gate's only recovery is to reload and edit down manually.
- **Permission stops at the link: edit vs view, with no identities or expiry.** Access has only two link-level capabilities; there are no per-person identities, audit log, member accounts, link expiry, granular revocation or rate limits. Anyone with the editable link can edit; anyone with the view link can read while the PC is online. The two keys are independent: replacing only the edit key leaves the old view link valid, and replacing only the view key leaves the edit link valid, until that key's own file is rotated. A key in a URL fragment is a bearer capability that can be forwarded or copied; it is not a login or a confidential per-person grant. The existing edit link is unchanged by this round.
- **Read-only is a UI lock on the same live board, not redaction or a separate screen.** The view link sees the full board (including archived rows, which simply lose their 恢复 / 删除 actions), can export the same PDF, and can copy text from readOnly fields; those fields remain tab-focusable. Disabled status buttons still show their status colours; there is no watermark, per-field redaction, audit trail, separate read-only layout or cached copy. Hiding/disabling is the honest UI for the capability, while the server's 403 `read_only` is what actually prevents writes and history reads. View mode still depends on the work PC/tunnel and shares the same polling ceilings for updates it receives.
- **Shared chrome and configuration ceilings.** The gate is a blocking full-viewport overlay with no dismiss; at 1440×900 the observed offline card is 500×345.4px, and its retry button is only 32.8px tall (30.1px at 390). The footer sync dot is 6px and the status text 11px (10.5px mobile). Mode selection is not exposed in the UI: `config.js` is public and holds only the HTTPS `apiBase`; either link's key rides in `#key=…` and is sent only as `X-Board-Key`. Server source is publishable in the Pages root by design, while runtime data is excluded from git; the backend is a single local SQLite file with a bounded 2,000-version history and manual restore, not a scalable multi-server store. CORS defaults open with key auth (it can be restricted with `STARMAP_ALLOWED_ORIGINS`), and only the Node service's static allowlist protects key/db/server source from being served by that backend.

- **Residual seed content.** The seed builder in `app.js` still writes obsolete `notes` arrays, old non-todo statuses and obsolete weekly-focus strings into its demo literals; `createSeedGroups()` overwrites every status to todo, adds creation stamps and deletes the notes and `group.focus` before any node is rendered or saved, and `normalizeGroup()` also drops focus and defaults links. Nothing displays or persists those old notes or weekly-focus strings; the dead literals remain and should not be copied into new data.

### Verification

Round-12 final regression evidence: `python tools/smoke_test.py` → **149 / 149** local-demo checks (the shared branch is isolated, so the ten previous rounds still pass). `node --test server/tests/server.test.mjs` → **9 / 9**: auth with two keys (GET with edit key returns role edit; GET with view key returns 200 role view with the same board; view PUT 403 `read_only` with revision unchanged; view `/api/revisions` 403; the keys differ), static allowlist, persistence, stale-base three-way merge, concurrent new-node + status edits, same-field conflict report, archive + stale-edit merge into one archived item (local task edit preserved; group summary preserved), invalid-data rejection, an oversized valid board (750 extra nodes) returning HTTP 413 `board_too_large` with revision unchanged, CORS restriction, history list and restore. `python tools/shared_smoke_test.py` → **20 / 20** with a temporary static front end on a separate origin and the real local Node service driving multiple browser contexts: all previous shared checks (cross-origin editing, fresh-context persistence, no `starmap-demo-v5` write, active-field preservation, conflicts, offline lock/pending recovery, server stop/restart reconnect, gate closing node/task/group dialogs, mocked PUT 413 too-large gate/manual recovery, wrong/missing keys) plus the read-only link: `html.is-readonly`, readOnly fields, all four status buttons disabled, hidden rail actions/new-node/nav-more/delete, read-only footer/status copy, and live receipt of an editable-link title change with revert while a view-key PUT is rejected 403 `read_only`; saved as `.impeccable/review/shared-readonly.png`. Axe re-scans previously reported zero violations for shared connected desktop/mobile, offline gate desktop/mobile, wrong-key gate and missing-key gate. Live verification on the actual GitHub Pages view link: it opened read-only, showed a live edit, and a direct view-key PUT returned 403 (`docs/preview-live-readonly.png`, alongside `docs/preview-live-share.png`). `docs/preview-shared.png` was recaptured after the chart reveal settles (`#chartStage` `is-revealing` false, opacity 1, clip none) so the star map's right edge is complete; `shared-synced.png`, `shared-offline.png`, `shared-sync-conflict.png` remain test-state evidence with a temporary test database node title “共享看板 E2E 标题” (not a seed or permanent change), plus the previous 32 local-demo images.
