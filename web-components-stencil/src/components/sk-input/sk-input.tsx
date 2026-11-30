import { AttachInternals, Component, Event, EventEmitter, h, Host, Method, Prop, Watch } from '@stencil/core';

import { applyCustomValidity, buildFormControlDetail, syncFormValue, type SkFormControlDetail } from '../../utils/form-control';
import { INPUT_TYPE_DEFAULT, type InputType } from './sk-input.types';

/**
 * `<sk-input>` is a form-associated text field with label, hint, and error messaging.
 *
 * @part input - Native input element
 */
@Component({
  tag: 'sk-input',
  styleUrl: './sk-input.css',
  shadow: true,
  formAssociated: true,
})
export class SkInput {
  @AttachInternals() internals!: ElementInternals;

  @Prop({ mutable: true, reflect: true }) value: string = '';
  @Prop({ reflect: true }) name?: string;
  @Prop() placeholder = '';
  @Prop({ reflect: true }) disabled = false;
  @Prop({ reflect: true }) required = false;
  @Prop({ reflect: true }) readonly = false;
  @Prop() type: InputType = INPUT_TYPE_DEFAULT;
  @Prop() label = '';
  @Prop() hint = '';
  @Prop({ reflect: true }) error: string | boolean = false;
  @Prop({ attribute: 'aria-label' }) accessibleLabel?: string;

  @Event() skChange!: EventEmitter<SkFormControlDetail<string>>;
  @Event() skInput!: EventEmitter<SkFormControlDetail<string>>;
  @Event() skBlur!: EventEmitter<SkFormControlDetail<string>>;
  @Event() skFocus!: EventEmitter<SkFormControlDetail<string>>;

  private inputEl?: HTMLInputElement;

  componentWillLoad() {
    this.syncFormState();
  }

  @Watch('value')
  @Watch('error')
  @Watch('required')
  handleFormState() {
    this.syncFormState();
  }

  private syncFormState() {
    syncFormValue(this.internals, this.value);
    const errorMessage = this.hasError() ? this.getErrorMessage() || 'Invalid value' : undefined;
    applyCustomValidity(this.internals, errorMessage);
  }

  private bindInput = (el?: HTMLInputElement) => {
    this.inputEl = el;
  };

  private emitDetail(emitter: EventEmitter<SkFormControlDetail<string>>, value: string) {
    emitter.emit(buildFormControlDetail(this.name, value));
  }

  private handleChange = (event: Event) => {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.syncFormState();
    this.emitDetail(this.skChange, this.value);
  };

  private handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.syncFormState();
    this.emitDetail(this.skInput, this.value);
  };

  private handleBlur = () => {
    this.emitDetail(this.skBlur, this.value);
  };

  private handleFocus = () => {
    this.emitDetail(this.skFocus, this.value);
  };

  @Method()
  async getInputReference(): Promise<HTMLInputElement> {
    return this.inputEl as HTMLInputElement;
  }

  @Method()
  async setFocus(): Promise<void> {
    this.inputEl?.focus();
  }

  @Method()
  async setBlur(): Promise<void> {
    this.inputEl?.blur();
  }

  private getAccessibleLabel() {
    return this.accessibleLabel || this.label || this.placeholder;
  }

  private getErrorMessage(): string {
    return typeof this.error === 'string' ? this.error : '';
  }

  private hasError(): boolean {
    return this.error === true || (typeof this.error === 'string' && this.error.length > 0);
  }

  render() {
    const descriptionId = 'description';

    return (
      <Host>
        <label class={{ wrapper: true, 'is-disabled': this.disabled, 'has-error': this.hasError() }}>
          {this.label ? <sk-caption class="label">{this.label}</sk-caption> : null}

          <input
            part="input"
            ref={this.bindInput}
            class="input"
            type={this.type}
            name={this.name}
            value={this.value}
            placeholder={this.placeholder}
            disabled={this.disabled}
            required={this.required}
            readonly={this.readonly}
            aria-label={this.getAccessibleLabel()}
            aria-invalid={this.hasError() ? 'true' : 'false'}
            aria-describedby={this.hint || this.getErrorMessage() ? descriptionId : undefined}
            onChange={this.handleChange}
            onInput={this.handleInput}
            onBlur={this.handleBlur}
            onFocus={this.handleFocus}
          />

          {this.hint || this.getErrorMessage() ? (
            <sk-caption id={descriptionId} class={{ description: true, error: this.hasError() }}>
              {this.getErrorMessage() || this.hint}
            </sk-caption>
          ) : null}
        </label>
      </Host>
    );
  }
}