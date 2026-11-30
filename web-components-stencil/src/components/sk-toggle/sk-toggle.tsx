import { AttachInternals, Component, Event, EventEmitter, h, Host, Method, Prop, Watch } from '@stencil/core';

import { buildFormControlDetail, syncCheckboxFormValue, type SkFormControlDetail } from '../../utils/form-control';
import { TOGGLE_FORM_VALUE_DEFAULT } from './sk-toggle.types';

/**
 * `<sk-toggle>` is a form-associated switch for boolean settings.
 *
 * @part switch - The visible switch button
 * @part input - Hidden checkbox used for form submission
 */
@Component({
  tag: 'sk-toggle',
  styleUrl: './sk-toggle.css',
  shadow: true,
  formAssociated: true,
})
export class SkToggle {
  @AttachInternals() internals!: ElementInternals;

  @Prop({ mutable: true, reflect: true }) checked = false;
  @Prop({ reflect: true }) disabled = false;
  @Prop({ reflect: true }) name?: string;
  @Prop() formValue = TOGGLE_FORM_VALUE_DEFAULT;
  @Prop() label?: string;
  @Prop({ attribute: 'aria-label' }) accessibleLabel?: string;

  @Event() skChange!: EventEmitter<SkFormControlDetail<boolean>>;
  @Event() skFocus!: EventEmitter<SkFormControlDetail<boolean>>;
  @Event() skBlur!: EventEmitter<SkFormControlDetail<boolean>>;

  private controlEl?: HTMLInputElement;
  private switchEl?: HTMLButtonElement;

  componentWillLoad() {
    this.syncFormState();
  }

  @Watch('checked')
  handleFormState() {
    this.syncFormState();
  }

  private syncFormState() {
    syncCheckboxFormValue(this.internals, this.checked, this.formValue);
    if (this.controlEl) {
      this.controlEl.checked = this.checked;
    }
  }

  private bindControl = (el?: HTMLInputElement) => {
    this.controlEl = el;
    if (el) {
      el.checked = this.checked;
    }
  };

  private bindSwitch = (el?: HTMLButtonElement) => {
    this.switchEl = el;
  };

  private emitDetail(emitter: EventEmitter<SkFormControlDetail<boolean>>, value: boolean) {
    emitter.emit(buildFormControlDetail(this.name, value));
  }

  private handleToggle = () => {
    if (this.disabled) {
      return;
    }

    this.checked = !this.checked;
    this.syncFormState();
    this.skChange.emit(buildFormControlDetail(this.name, this.checked));
  };

  private handleFocus = () => {
    this.emitDetail(this.skFocus, this.checked);
  };

  private handleBlur = () => {
    this.emitDetail(this.skBlur, this.checked);
  };

  @Method()
  async getInputReference(): Promise<HTMLInputElement> {
    return this.controlEl as HTMLInputElement;
  }

  @Method()
  async setFocus(): Promise<void> {
    this.switchEl?.focus();
  }

  @Method()
  async setBlur(): Promise<void> {
    this.switchEl?.blur();
  }

  private getAccessibleLabel() {
    if (this.accessibleLabel) {
      return this.accessibleLabel;
    }

    if (this.label) {
      return this.label;
    }

    return this.checked ? 'Switch to light mode' : 'Switch to dark mode';
  }

  render() {
    return (
      <Host>
        <input
          part="input"
          ref={this.bindControl}
          type="checkbox"
          class="visually-hidden"
          name={this.name}
          value={this.formValue}
          checked={this.checked}
          disabled={this.disabled}
          tabindex={-1}
          aria-hidden="true"
        />

        <button
          part="switch"
          ref={this.bindSwitch}
          class={{
            toggle: true,
            'is-checked': this.checked,
          }}
          type="button"
          role="switch"
          aria-checked={this.checked ? 'true' : 'false'}
          aria-label={this.getAccessibleLabel()}
          disabled={this.disabled}
          onClick={this.handleToggle}
          onFocus={this.handleFocus}
          onBlur={this.handleBlur}
        >
          <span class="track" aria-hidden="true">
            <span class="thumb" />
            <span class="thumb-icon">
              <sk-icon name={this.checked ? 'sun' : 'moon'} size={8} aria-label={undefined} />
            </span>
          </span>

          {this.label ? <sk-caption class="label">{this.label}</sk-caption> : null}
        </button>
      </Host>
    );
  }
}