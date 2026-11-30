import { AttachInternals, Component, Event, EventEmitter, h, Host, Method, Prop, Watch } from '@stencil/core';

import { buildFormControlDetail, syncFormValue, type SkFormControlDetail } from '../../utils/form-control';

/**
 * `<sk-select>` is a form-associated dropdown for choosing one option from a list.
 *
 * @part select - Native select element
 */
@Component({
  tag: 'sk-select',
  styleUrl: './sk-select.css',
  shadow: true,
  formAssociated: true,
})
export class SkSelect {
  @AttachInternals() internals!: ElementInternals;

  @Prop() options: string[] | string = [];
  @Prop({ mutable: true, reflect: true }) value: string | null = null;
  @Prop({ reflect: true }) name?: string;
  @Prop() label = '';
  @Prop() placeholder = 'Select...';
  @Prop({ reflect: true }) disabled = false;
  @Prop({ reflect: true }) required = false;
  @Prop({ attribute: 'aria-label' }) accessibleLabel?: string;

  @Event() skChange!: EventEmitter<SkFormControlDetail<string | null>>;
  @Event() skInput!: EventEmitter<SkFormControlDetail<string | null>>;
  @Event() skFocus!: EventEmitter<SkFormControlDetail<string | null>>;
  @Event() skBlur!: EventEmitter<SkFormControlDetail<string | null>>;

  private selectEl?: HTMLSelectElement;

  componentWillLoad() {
    this.syncFormState();
  }

  @Watch('value')
  handleFormState() {
    this.syncFormState();
  }

  private syncFormState() {
    syncFormValue(this.internals, this.value ?? '');
  }

  private bindSelect = (el?: HTMLSelectElement) => {
    this.selectEl = el;
  };

  private emitDetail(emitter: EventEmitter<SkFormControlDetail<string | null>>, nextValue: string | null) {
    emitter.emit(buildFormControlDetail(this.name, nextValue));
  }

  private getNormalizedOptions(): string[] {
    if (Array.isArray(this.options)) {
      return this.options;
    }

    if (typeof this.options !== 'string' || this.options.trim() === '') {
      return [];
    }

    try {
      const parsed = JSON.parse(this.options);
      return Array.isArray(parsed) ? parsed.filter((option): option is string => typeof option === 'string') : [];
    } catch {
      return this.options
        .split(',')
        .map((option) => option.trim())
        .filter(Boolean);
    }
  }

  private handleChange = (event: Event) => {
    const target = event.target as HTMLSelectElement;
    this.value = target.value || null;
    this.syncFormState();
    this.emitDetail(this.skChange, this.value);
  };

  private handleInput = (event: Event) => {
    const target = event.target as HTMLSelectElement;
    this.value = target.value || null;
    this.syncFormState();
    this.emitDetail(this.skInput, this.value);
  };

  private handleFocus = () => {
    this.emitDetail(this.skFocus, this.value);
  };

  private handleBlur = () => {
    this.emitDetail(this.skBlur, this.value);
  };

  @Method()
  async getInputReference(): Promise<HTMLSelectElement> {
    return this.selectEl as HTMLSelectElement;
  }

  @Method()
  async setFocus(): Promise<void> {
    this.selectEl?.focus();
  }

  @Method()
  async setBlur(): Promise<void> {
    this.selectEl?.blur();
  }

  private getAccessibleLabel() {
    return this.accessibleLabel || this.label || this.placeholder;
  }

  render() {
    const normalizedOptions = this.getNormalizedOptions();
    const selectedValue = this.value ?? '';

    return (
      <Host>
        <label class={{ wrapper: true, 'is-disabled': this.disabled }}>
          {this.label ? <sk-caption class="label">{this.label}</sk-caption> : null}

          <span class="field">
            <select
              part="select"
              ref={this.bindSelect}
              class="select"
              name={this.name}
              disabled={this.disabled}
              required={this.required}
              aria-label={this.getAccessibleLabel()}
              onInput={this.handleInput}
              onChange={this.handleChange}
              onFocus={this.handleFocus}
              onBlur={this.handleBlur}
            >
              <option value="" disabled selected={selectedValue === ''}>
                {this.placeholder}
              </option>
              {normalizedOptions.map((option) => (
                <option key={option} value={option} selected={selectedValue === option}>
                  {option}
                </option>
              ))}
            </select>

            <span class="icon" aria-hidden="true">
              <sk-icon name="chevron" dir="down" size={18} aria-label={undefined} />
            </span>
          </span>
        </label>
      </Host>
    );
  }
}