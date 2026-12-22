# sk-button



<!-- Auto Generated Below -->


## Overview

<sk-button> triggers an action with a single click or tap and acts as a clear call to action.
Variants express a hierarchy of importance so users can quickly identify the main, alternative, supplementary, and destructive actions on a page.
It can be used as a button or as a link, depending on whether the `href` property is set.

## Properties

| Property                | Attribute                 | Description | Type                                                   | Default     |
| ----------------------- | ------------------------- | ----------- | ------------------------------------------------------ | ----------- |
| `accessibleLabel`       | `aria-label`              |             | `string`                                               | `undefined` |
| `align`                 | `align`                   |             | `"between" \| "center"`                                | `'center'`  |
| `disabled`              | `disabled`                |             | `boolean`                                              | `false`     |
| `download`              | `download`                |             | `string`                                               | `undefined` |
| `focusableWhenDisabled` | `focusable-when-disabled` |             | `boolean`                                              | `false`     |
| `fullWidth`             | `full-width`              |             | `boolean`                                              | `false`     |
| `href`                  | `href`                    |             | `string`                                               | `undefined` |
| `iconOnly`              | `icon-only`               |             | `boolean`                                              | `false`     |
| `loading`               | `loading`                 |             | `boolean`                                              | `false`     |
| `pressed`               | `pressed`                 |             | `boolean`                                              | `undefined` |
| `rel`                   | `rel`                     |             | `string`                                               | `undefined` |
| `size`                  | `size`                    |             | `"lg" \| "md" \| "sm" \| "xl"`                         | `'md'`      |
| `target`                | `target`                  |             | `string`                                               | `undefined` |
| `type`                  | `type`                    |             | `"button" \| "reset" \| "submit"`                      | `'button'`  |
| `variant`               | `variant`                 |             | `"destructive" \| "ghost" \| "primary" \| "secondary"` | `'primary'` |


## Events

| Event     | Description | Type                                       |
| --------- | ----------- | ------------------------------------------ |
| `skBlur`  |             | `CustomEvent<void>`                        |
| `skClick` |             | `CustomEvent<KeyboardEvent \| MouseEvent>` |
| `skFocus` |             | `CustomEvent<void>`                        |


## Slots

| Slot                                  | Description                    |
| ------------------------------------- | ------------------------------ |
|                                       | The default slot               |
| `"Text content placed within button"` |                                |
| `"iconLeft"`                          | Optional leading icon content  |
| `"iconRight"`                         | Optional trailing icon content |


## Shadow Parts

| Part       | Description                                                |
| ---------- | ---------------------------------------------------------- |
| `"button"` | The button or anchor element rendered within the component |


## Dependencies

### Depends on

- [sk-spinner](../sk-spinner)

### Graph
```mermaid
graph TD;
  sk-button --> sk-spinner
  sk-spinner --> sk-caption
  style sk-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
