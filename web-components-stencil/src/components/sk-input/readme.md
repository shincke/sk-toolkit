# sk-input



<!-- Auto Generated Below -->


## Overview

`<sk-input>` is a form-associated text field with label, hint, and error messaging.

## Properties

| Property          | Attribute     | Description | Type                                                                        | Default     |
| ----------------- | ------------- | ----------- | --------------------------------------------------------------------------- | ----------- |
| `accessibleLabel` | `aria-label`  |             | `string`                                                                    | `undefined` |
| `disabled`        | `disabled`    |             | `boolean`                                                                   | `false`     |
| `error`           | `error`       |             | `boolean \| string`                                                         | `false`     |
| `hint`            | `hint`        |             | `string`                                                                    | `''`        |
| `label`           | `label`       |             | `string`                                                                    | `''`        |
| `name`            | `name`        |             | `string`                                                                    | `undefined` |
| `placeholder`     | `placeholder` |             | `string`                                                                    | `''`        |
| `readonly`        | `readonly`    |             | `boolean`                                                                   | `false`     |
| `required`        | `required`    |             | `boolean`                                                                   | `false`     |
| `type`            | `type`        |             | `"email" \| "number" \| "password" \| "search" \| "tel" \| "text" \| "url"` | `'text'`    |
| `value`           | `value`       |             | `string`                                                                    | `''`        |


## Events

| Event      | Description | Type                  |
| ---------- | ----------- | --------------------- |
| `skBlur`   |             | `CustomEvent<string>` |
| `skChange` |             | `CustomEvent<string>` |
| `skFocus`  |             | `CustomEvent<string>` |
| `skInput`  |             | `CustomEvent<string>` |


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

| Part      | Description          |
| --------- | -------------------- |
| `"input"` | Native input element |


## Dependencies

### Depends on

- [sk-caption](../sk-caption)

### Graph
```mermaid
graph TD;
  sk-input --> sk-caption
  style sk-input fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
