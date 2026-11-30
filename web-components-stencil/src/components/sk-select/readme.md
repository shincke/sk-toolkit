# sk-select



<!-- Auto Generated Below -->


## Overview

`<sk-select>` is a form-associated dropdown for choosing one option from a list.

## Properties

| Property          | Attribute     | Description | Type                 | Default       |
| ----------------- | ------------- | ----------- | -------------------- | ------------- |
| `accessibleLabel` | `aria-label`  |             | `string`             | `undefined`   |
| `disabled`        | `disabled`    |             | `boolean`            | `false`       |
| `label`           | `label`       |             | `string`             | `''`          |
| `name`            | `name`        |             | `string`             | `undefined`   |
| `options`         | `options`     |             | `string \| string[]` | `[]`          |
| `placeholder`     | `placeholder` |             | `string`             | `'Select...'` |
| `required`        | `required`    |             | `boolean`            | `false`       |
| `value`           | `value`       |             | `string`             | `null`        |


## Events

| Event      | Description | Type                  |
| ---------- | ----------- | --------------------- |
| `skBlur`   |             | `CustomEvent<string>` |
| `skChange` |             | `CustomEvent<string>` |
| `skFocus`  |             | `CustomEvent<string>` |
| `skInput`  |             | `CustomEvent<string>` |


## Methods

### `getInputReference() => Promise<HTMLSelectElement>`



#### Returns

Type: `Promise<HTMLSelectElement>`



### `setBlur() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `setFocus() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Shadow Parts

| Part       | Description           |
| ---------- | --------------------- |
| `"select"` | Native select element |


## Dependencies

### Depends on

- [sk-caption](../sk-caption)
- [sk-icon](../sk-icon)

### Graph
```mermaid
graph TD;
  sk-select --> sk-caption
  sk-select --> sk-icon
  style sk-select fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
