import { h, render } from '@stencil/vitest';
import { describe, expect, it, vi } from 'vitest';

describe('sk-modal', () => {
  it('renders nothing when closed', async () => {
    const { root } = await render(<sk-modal heading="Menu"></sk-modal>);

    expect(root.shadowRoot?.querySelector('.panel')).toBeNull();
  });

  it('renders a labelled modal dialog when open', async () => {
    const { root } = await render(<sk-modal open heading="Menu"></sk-modal>);

    const panel = root.shadowRoot?.querySelector('.panel');
    expect(panel?.getAttribute('role')).toBe('dialog');
    expect(panel?.getAttribute('aria-modal')).toBe('true');
    expect(panel?.getAttribute('aria-label')).toBe('Menu');
  });

  it('prefers an explicit aria-label over the heading', async () => {
    const { root } = await render(<sk-modal open heading="Menu" aria-label="Site menu"></sk-modal>);

    expect(root.shadowRoot?.querySelector('.panel')?.getAttribute('aria-label')).toBe('Site menu');
  });

  it('renders the built-in heading row and close button', async () => {
    const { root } = await render(<sk-modal open heading="Menu"></sk-modal>);

    expect(root.shadowRoot?.querySelector('.title')?.textContent).toBe('Menu');
    expect(root.shadowRoot?.querySelector('.close-button')).toBeTruthy();
  });

  it('replaces the built-in header with the header slot', async () => {
    const { root } = await render(
      <sk-modal open>
        <div slot="header">Custom header</div>
      </sk-modal>,
    );

    expect(root.shadowRoot?.querySelector('slot[name="header"]')).toBeTruthy();
    expect(root.shadowRoot?.querySelector('.close-button')).toBeNull();
  });

  it('renders the footer only when the footer slot is used', async () => {
    const withoutFooter = await render(<sk-modal open heading="Menu"></sk-modal>);
    expect(withoutFooter.root.shadowRoot?.querySelector('.footer')).toBeNull();

    const withFooter = await render(
      <sk-modal open heading="Menu">
        <div slot="footer">Footer</div>
      </sk-modal>,
    );
    expect(withFooter.root.shadowRoot?.querySelector('.footer')).toBeTruthy();
  });

  it('applies placement and width', async () => {
    const { root } = await render(<sk-modal open placement="top" width={455}></sk-modal>);

    const backdrop = root.shadowRoot?.querySelector('.backdrop');
    const panel = root.shadowRoot?.querySelector('.panel') as HTMLElement;

    expect(root.getAttribute('placement')).toBe('top');
    expect(backdrop?.classList.contains('placement-top')).toBe(true);
    expect(panel.style.getPropertyValue('--sk-modal-width')).toBe('455px');
  });

  it('treats a numeric width string as pixels and keeps CSS lengths as they are', async () => {
    const numeric = await render(<sk-modal open width={'455' as unknown as number}></sk-modal>);
    expect((numeric.root.shadowRoot?.querySelector('.panel') as HTMLElement).style.getPropertyValue('--sk-modal-width')).toBe('455px');

    const length = await render(<sk-modal open width={'40rem' as unknown as number}></sk-modal>);
    expect((length.root.shadowRoot?.querySelector('.panel') as HTMLElement).style.getPropertyValue('--sk-modal-width')).toBe('40rem');
  });

  it('closes and emits skClose from the close button', async () => {
    const { root, waitForChanges } = await render(<sk-modal open heading="Menu"></sk-modal>);
    const modal = root as HTMLSkModalElement;

    const handler = vi.fn();
    root.addEventListener('skClose', handler);

    (root.shadowRoot?.querySelector('.close-button') as HTMLButtonElement).click();
    await waitForChanges();

    expect(modal.open).toBe(false);
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape', async () => {
    const { root, waitForChanges } = await render(<sk-modal open heading="Menu"></sk-modal>);
    const modal = root as HTMLSkModalElement;

    const handler = vi.fn();
    root.addEventListener('skClose', handler);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await waitForChanges();

    expect(modal.open).toBe(false);
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('closes when the backdrop is clicked', async () => {
    const { root, waitForChanges } = await render(<sk-modal open heading="Menu"></sk-modal>);
    const modal = root as HTMLSkModalElement;

    (root.shadowRoot?.querySelector('.backdrop') as HTMLElement).click();
    await waitForChanges();

    expect(modal.open).toBe(false);
  });

  it('stays open on backdrop click when close-on-backdrop is false', async () => {
    const { root, waitForChanges } = await render(<sk-modal open heading="Menu" closeOnBackdrop={false}></sk-modal>);
    const modal = root as HTMLSkModalElement;

    (root.shadowRoot?.querySelector('.backdrop') as HTMLElement).click();
    await waitForChanges();

    expect(modal.open).toBe(true);
  });
});
