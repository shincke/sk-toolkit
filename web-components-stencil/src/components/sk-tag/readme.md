# sk-tag



<!-- Auto Generated Below -->


## Overview

<sk-tag> is a small label for quick recognition and navigation.
Status and filled variants are used for static and non-interactive tags.
Interactive is the only clickable variant and can be used for filtering and performing actions.
If variant is interactive, checkbox and radio attr will work, otherwise they will be ignored.

## Properties

| Property    | Attribute    | Description | Type                                                                        | Default     |
| ----------- | ------------ | ----------- | --------------------------------------------------------------------------- | ----------- |
| `ariaLabel` | `aria-label` |             | `string`                                                                    | `undefined` |
| `checkbox`  | `checkbox`   |             | `boolean`                                                                   | `false`     |
| `checked`   | `checked`    |             | `boolean`                                                                   | `false`     |
| `color`     | `color`      |             | `"accent" \| "default" \| "error" \| "secondary" \| "success" \| "warning"` | `'default'` |
| `disabled`  | `disabled`   |             | `boolean`                                                                   | `false`     |
| `external`  | `external`   |             | `boolean`                                                                   | `false`     |
| `href`      | `href`       |             | `string`                                                                    | `undefined` |
| `label`     | `label`      |             | `string`                                                                    | `''`        |
| `radio`     | `radio`      |             | `boolean`                                                                   | `false`     |
| `size`      | `size`       |             | `"lg" \| "md" \| "sm" \| "xs"`                                              | `'sm'`      |
| `variant`   | `variant`    |             | `"filled" \| "interactive" \| "status"`                                     | `'status'`  |


## Events

| Event      | Description | Type                                       |
| ---------- | ----------- | ------------------------------------------ |
| `skChange` |             | `CustomEvent<boolean>`                     |
| `skClick`  |             | `CustomEvent<KeyboardEvent \| MouseEvent>` |


## Slots

| Slot     | Description                                               |
| -------- | --------------------------------------------------------- |
|          | The default slot                                          |
| `"icon"` | Optional leading icon content                             |
| `"text"` | Optional content used when the label prop is not provided |


## Dependencies

### Depends on

- [sk-caption](../sk-caption)

### Graph
```mermaid
graph TD;
  sk-tag --> sk-caption
  style sk-tag fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
