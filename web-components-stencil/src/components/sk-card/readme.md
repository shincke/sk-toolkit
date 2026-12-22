# sk-card



<!-- Auto Generated Below -->


## Overview

`<sk-card>` groups related content with optional image and selection states.
By default the whole card is a button (`interactive`). Set `interactive="false"` for a purely informational
card, which drops the button semantics, pointer cursor and hover lift so it can safely hold links and buttons.

## Properties

| Property          | Attribute     | Description | Type                                 | Default     |
| ----------------- | ------------- | ----------- | ------------------------------------ | ----------- |
| `accessibleLabel` | `aria-label`  |             | `string`                             | `undefined` |
| `cardTitle`       | `title`       |             | `string`                             | `''`        |
| `imageAlt`        | `image-alt`   |             | `string`                             | `''`        |
| `imageSrc`        | `image-src`   |             | `string`                             | `''`        |
| `interactive`     | `interactive` |             | `boolean`                            | `true`      |
| `selected`        | `selected`    |             | `boolean`                            | `false`     |
| `subtitle`        | `subtitle`    |             | `string`                             | `''`        |
| `variant`         | `variant`     |             | `"default" \| "image" \| "selected"` | `'default'` |


## Events

| Event     | Description | Type                                       |
| --------- | ----------- | ------------------------------------------ |
| `skClick` |             | `CustomEvent<KeyboardEvent \| MouseEvent>` |


## Slots

| Slot             | Description       |
| ---------------- | ----------------- |
|                  | The default slot  |
| `"default"`      | Card body content |
| `"footer-end"`   |                   |
| `"footer-start"` |                   |


## Dependencies

### Depends on

- [sk-icon](../sk-icon)
- [sk-caption](../sk-caption)
- [sk-heading](../sk-heading)

### Graph
```mermaid
graph TD;
  sk-card --> sk-icon
  sk-card --> sk-caption
  sk-card --> sk-heading
  style sk-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
