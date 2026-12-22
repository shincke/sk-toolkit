# sk-modal



<!-- Auto Generated Below -->


## Overview

`<sk-modal>` is a centered (or top-aligned) dialog over a blurred backdrop.
It traps focus, closes on Escape or a backdrop click, locks page scroll and restores focus to the previously
focused element when it closes. Mark the element that should receive focus first with `autofocus`;
otherwise the first focusable element inside the dialog is used.

Every section (header, body, footer) shares one text pattern: titles use `sk-heading`, copy uses `sk-text`
and small labels use `sk-caption`. Compose slotted content from those components rather than styling raw text.

## Properties

| Property          | Attribute           | Description | Type                | Default     |
| ----------------- | ------------------- | ----------- | ------------------- | ----------- |
| `accessibleLabel` | `aria-label`        |             | `string`            | `undefined` |
| `closeOnBackdrop` | `close-on-backdrop` |             | `boolean`           | `true`      |
| `heading`         | `heading`           |             | `string`            | `''`        |
| `open`            | `open`              |             | `boolean`           | `false`     |
| `placement`       | `placement`         |             | `"center" \| "top"` | `'center'`  |
| `width`           | `width`             |             | `number \| string`  | `480`       |


## Events

| Event     | Description | Type                |
| --------- | ----------- | ------------------- |
| `skClose` |             | `CustomEvent<void>` |


## Slots

| Slot        | Description                                         |
| ----------- | --------------------------------------------------- |
|             | The default slot                                    |
| `"default"` | Modal body content                                  |
| `"footer"`  | Optional footer content                             |
| `"header"`  | Optional header (replaces the built-in heading row) |


## Shadow Parts

| Part      | Description      |
| --------- | ---------------- |
| `"panel"` | The dialog panel |


## Dependencies

### Depends on

- [sk-heading](../sk-heading)
- [sk-icon](../sk-icon)

### Graph
```mermaid
graph TD;
  sk-modal --> sk-heading
  sk-modal --> sk-icon
  style sk-modal fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
