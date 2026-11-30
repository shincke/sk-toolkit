# sk-toggle



<!-- Auto Generated Below -->


## Overview

`<sk-toggle>` is a form-associated switch for boolean settings.

## Properties

| Property          | Attribute    | Description | Type      | Default     |
| ----------------- | ------------ | ----------- | --------- | ----------- |
| `accessibleLabel` | `aria-label` |             | `string`  | `undefined` |
| `checked`         | `checked`    |             | `boolean` | `false`     |
| `disabled`        | `disabled`   |             | `boolean` | `false`     |
| `formValue`       | `form-value` |             | `string`  | `'on'`      |
| `label`           | `label`      |             | `string`  | `undefined` |
| `name`            | `name`       |             | `string`  | `undefined` |


## Events

| Event      | Description | Type                   |
| ---------- | ----------- | ---------------------- |
| `skBlur`   |             | `CustomEvent<boolean>` |
| `skChange` |             | `CustomEvent<boolean>` |
| `skFocus`  |             | `CustomEvent<boolean>` |


## Methods

### `getInputReference() => Promise<HTMLInputElement>`



#### Returns

Type: `Promise<HTMLInputElement>`



### `setBlur() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `setFocus() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Shadow Parts

| Part       | Description                              |
| ---------- | ---------------------------------------- |
| `"input"`  | Hidden checkbox used for form submission |
| `"switch"` | The visible switch button                |


## Dependencies

### Depends on

- [sk-icon](../sk-icon)
- [sk-caption](../sk-caption)

### Graph
```mermaid
graph TD;
  sk-toggle --> sk-icon
  sk-toggle --> sk-caption
  style sk-toggle fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
