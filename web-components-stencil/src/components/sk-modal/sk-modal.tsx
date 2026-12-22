import { Component, Element, Event, EventEmitter, h, Host, Prop, State, Watch } from '@stencil/core';

import { focusElement, getDeepActiveElement, getDeepFocusableElements } from '../../utils/focus';
import { MODAL_PLACEMENT_DEFAULT, MODAL_WIDTH_DEFAULT, type ModalPlacement } from './sk-modal.types';

/**
 * `<sk-modal>` is a centered (or top-aligned) dialog over a blurred backdrop.
 * It traps focus, closes on Escape or a backdrop click, locks page scroll and restores focus to the previously
 * focused element when it closes. Mark the element that should receive focus first with `autofocus`;
 * otherwise the first focusable element inside the dialog is used.
 *
 * Every section (header, body, footer) shares one text pattern: titles use `sk-heading`, copy uses `sk-text`
 * and small labels use `sk-caption`. Compose slotted content from those components rather than styling raw text.
 *
 * @slot default - Modal body content
 * @slot header - Optional header (replaces the built-in heading row)
 * @slot footer - Optional footer content
 * @part panel - The dialog panel
 */
@Component({
  tag: 'sk-modal',
  styleUrl: './sk-modal.css',
  shadow: true,
})
export class SkModal {
  @Element() hostEl!: HTMLElement;

  @Prop({ mutable: true, reflect: true }) open = false;
  @Prop() heading = '';
  @Prop() width: number | string = MODAL_WIDTH_DEFAULT;
  @Prop({ reflect: true }) placement: ModalPlacement = MODAL_PLACEMENT_DEFAULT;
  @Prop({ attribute: 'close-on-backdrop' }) closeOnBackdrop = true;
  @Prop({ attribute: 'aria-label' }) accessibleLabel?: string;

  @State() isVisible = false;
  @State() isActive = false;

  @Event() skClose!: EventEmitter<void>;

  private previousActiveElement: HTMLElement | null = null;
  private closeTimer?: number;
  private panelEl?: HTMLElement;

  componentWillLoad() {
    this.isVisible = this.open;
    this.isActive = this.open;
  }

  componentDidLoad() {
    if (this.open) {
      this.handleOpenChange(true);
    }
  }

  @Watch('open')
  handleOpenChange(nextOpen: boolean) {
    if (nextOpen) {
      if (this.closeTimer) {
        window.clearTimeout(this.closeTimer);
        this.closeTimer = undefined;
      }

      this.isVisible = true;
      this.previousActiveElement = getDeepActiveElement();
      document.addEventListener('keydown', this.handleDocumentKeyDown);
      requestAnimationFrame(() => {
        this.isActive = true;
        document.body.style.overflow = 'hidden';
        this.focusInitialElement();
      });
      return;
    }

    this.isActive = false;
    document.body.style.overflow = '';
    document.removeEventListener('keydown', this.handleDocumentKeyDown);

    this.closeTimer = window.setTimeout(() => {
      this.isVisible = false;
      focusElement(this.previousActiveElement);
      this.previousActiveElement = null;
      this.closeTimer = undefined;
    }, 220);
  }

  disconnectedCallback() {
    document.body.style.overflow = '';
    document.removeEventListener('keydown', this.handleDocumentKeyDown);
    if (this.closeTimer) {
      window.clearTimeout(this.closeTimer);
      this.closeTimer = undefined;
    }
  }

  private bindPanel = (el?: HTMLElement) => {
    this.panelEl = el;
  };

  // A bare number (or a numeric attribute value such as `width="455"`) means pixels.
  private getWidth(): string {
    const width = String(this.width).trim();
    return /^\d+(\.\d+)?$/.test(width) ? `${width}px` : width;
  }

  private emitClose() {
    this.open = false;
    this.skClose.emit();
  }

  private handleBackdropClick = (event: MouseEvent) => {
    if (this.closeOnBackdrop && event.target === event.currentTarget) {
      this.emitClose();
    }
  };

  // Listening on the document keeps Escape working even if focus drifted outside the panel.
  private handleDocumentKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.emitClose();
    }
  };

  private handlePanelKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Tab') {
      this.trapFocus(event);
    }
  };

  private getFocusableElements(): HTMLElement[] {
    return this.panelEl ? getDeepFocusableElements(this.panelEl) : [];
  }

  private focusInitialElement() {
    // `autofocus` usually sits on an `sk-*` host whose native control lives in its shadow root.
    const preferred = this.hostEl.querySelector<HTMLElement>('[autofocus]');

    focusElement(preferred ?? this.getFocusableElements()[0]);
  }

  private trapFocus(event: KeyboardEvent) {
    const focusable = this.getFocusableElements();

    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = getDeepActiveElement();
    const isInside = active !== null && focusable.includes(active);

    if (event.shiftKey && (active === first || !isInside)) {
      event.preventDefault();
      last.focus();
      return;
    }

    if (!event.shiftKey && (active === last || !isInside)) {
      event.preventDefault();
      first.focus();
    }
  }

  private hasSlot(name: string): boolean {
    return Array.from(this.hostEl.children).some((child) => child.getAttribute('slot') === name);
  }

  private getAccessibleLabel(): string {
    return this.accessibleLabel || this.heading || 'Dialog';
  }

  render() {
    const hasHeaderSlot = this.hasSlot('header');
    const hasFooterSlot = this.hasSlot('footer');

    return (
      <Host>
        {this.isVisible ? (
          <div class={{ backdrop: true, [`placement-${this.placement}`]: true, 'is-open': this.isActive }} onClick={this.handleBackdropClick}>
            <div
              ref={this.bindPanel}
              part="panel"
              class={{ panel: true, 'is-open': this.isActive }}
              style={{ '--sk-modal-width': this.getWidth() }}
              role="dialog"
              aria-modal="true"
              aria-label={this.getAccessibleLabel()}
              onKeyDown={this.handlePanelKeyDown}
            >
              {hasHeaderSlot ? (
                <div class="header header-custom">
                  <slot name="header" />
                </div>
              ) : (
                <div class="header">
                  <sk-heading size="sm" class="title">
                    {this.heading}
                  </sk-heading>
                  <button class="close-button" type="button" aria-label="Close dialog" onClick={() => this.emitClose()}>
                    <sk-icon name="close" size={20} />
                  </button>
                </div>
              )}

              <div class="body">
                <slot />
              </div>

              {hasFooterSlot ? (
                <div class="footer">
                  <slot name="footer" />
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </Host>
    );
  }
}
