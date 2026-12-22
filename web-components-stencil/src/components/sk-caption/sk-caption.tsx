import { Component, h, Host, Prop } from '@stencil/core';

/**
 * `<sk-caption>` renders secondary, supporting text with optional alignment.
 *
 * @slot default - Caption text
 */
@Component({
  tag: 'sk-caption',
  styleUrl: './sk-caption.css',
  shadow: true,
})
export class SkCaption {
  @Prop({ reflect: true }) align: 'left' | 'center' | 'right' = 'left';

  render() {
    return (
      <Host>
        <p class={`caption align-${this.align}`}>
          <slot />
        </p>
      </Host>
    );
  }
}