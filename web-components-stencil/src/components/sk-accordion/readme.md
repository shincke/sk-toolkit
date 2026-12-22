# sk-accordion



<!-- Auto Generated Below -->


## Overview

`<sk-accordion>` is a single disclosure row: a full-width trigger that shows or hides its content.
Stack several of them for a list of collapsible sections. The component is uncontrolled by default
(it toggles itself on click) and also accepts `open` from the outside, so a parent can keep only one
section open by reacting to `skToggle`.

## Properties

| Property   | Attribute  | Description | Type      | Default |
| ---------- | ---------- | ----------- | --------- | ------- |
| `disabled` | `disabled` |             | `boolean` | `false` |
| `label`    | `label`    |             | `string`  | `''`    |
| `open`     | `open`     |             | `boolean` | `false` |


## Events

| Event      | Description | Type                              |
| ---------- | ----------- | --------------------------------- |
| `skToggle` |             | `CustomEvent<{ open: boolean; }>` |


## Slots

| Slot        | Description         |
| ----------- | ------------------- |
|             | The default slot    |
| `"default"` | Collapsible content |


## Shadow Parts

| Part        | Description                              |
| ----------- | ---------------------------------------- |
| `"panel"`   | The container of the collapsible content |
| `"trigger"` | The button that toggles the content      |


## Dependencies

### Depends on

- [sk-icon](../sk-icon)

### Graph
```mermaid
graph TD;
  sk-accordion --> sk-icon
  style sk-accordion fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
