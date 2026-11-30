# sk-drawer



<!-- Auto Generated Below -->


## Overview

`<sk-drawer>` is a slide-in panel with focus trap, Escape-to-close, and focus restore.

## Properties

| Property          | Attribute    | Description | Type                                                         | Default       |
| ----------------- | ------------ | ----------- | ------------------------------------------------------------ | ------------- |
| `accessibleLabel` | `aria-label` |             | `string`                                                     | `undefined`   |
| `drawerTitle`     | `title`      |             | `string`                                                     | `''`          |
| `isMobile`        | `is-mobile`  |             | `boolean`                                                    | `false`       |
| `open`            | `open`       |             | `boolean`                                                    | `false`       |
| `type`            | `type`       |             | `"profile-logged-in" \| "profile-logged-out" \| "selection"` | `'selection'` |
| `width`           | `width`      |             | `number \| string`                                           | `400`         |


## Events

| Event     | Description | Type                |
| --------- | ----------- | ------------------- |
| `skClose` |             | `CustomEvent<void>` |


## Slots

| Slot        | Description                                   |
| ----------- | --------------------------------------------- |
|             | The default slot                              |
| `"default"` | Drawer body content                           |
| `"footer"`  | Optional footer actions                       |
| `"header"`  | Optional header (replaces built-in title row) |


## Dependencies

### Depends on

- [sk-icon](../sk-icon)

### Graph
```mermaid
graph TD;
  sk-drawer --> sk-icon
  style sk-drawer fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
