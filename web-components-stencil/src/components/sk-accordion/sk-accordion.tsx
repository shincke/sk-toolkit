import { Component, Event, EventEmitter, h, Host, Prop } from '@stencil/core';

import type { SkAccordionToggleDetail } from './sk-accordion.types';

let accordionCounter = 0;

/**
 * `<sk-accordion>` is a single disclosure row: a full-width trigger that shows or hides its content.
 * Stack several of them for a list of collapsible sections. The component is uncontrolled by default
 * (it toggles itself on click) and also accepts `open` from the outside, so a parent can keep only one
 * section open by reacting to `skToggle`.
 *
 * @slot default - Collapsible content
 * @part trigger - The button that toggles the content
 * @part panel - The container of the collapsible content
 */
@Component({
  tag: 'sk-accordion',
  styleUrl: './sk-accordion.css',
  shadow: true,
})
export class SkAccordion {
  @Prop({ mutable: true, reflect: true }) open = false;
  @Prop() label = '';
  @Prop({ reflect: true }) disabled = false;

  @Event() skToggle!: EventEmitter<SkAccordionToggleDetail>;

  private readonly uid = `sk-accordion-${++accordionCounter}`;

  private handleClick = () => {
    if (this.disabled) {
      return;
    }

    this.open = !this.open;
    this.skToggle.emit({ open: this.open });
  };

  render() {
    const triggerId = `${this.uid}-trigger`;
    const panelId = `${this.uid}-panel`;

    return (
      <Host>
        <div class={{ accordion: true, 'is-open': this.open }}>
          <button
            id={triggerId}
            part="trigger"
            class="trigger"
            type="button"
            disabled={this.disabled}
            aria-expanded={this.open ? 'true' : 'false'}
            aria-controls={panelId}
            onClick={this.handleClick}
          >
            <span class="label">{this.label}</span>
            <sk-icon class="indicator" name="arrow-up-right" size={22} />
          </button>

          <div id={panelId} part="panel" class="panel" role="region" aria-labelledby={triggerId} hidden={!this.open}>
            <slot />
          </div>
        </div>
      </Host>
    );
  }
}
