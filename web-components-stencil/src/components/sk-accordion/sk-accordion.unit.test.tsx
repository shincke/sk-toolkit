import { h, render } from '@stencil/vitest';
import { describe, expect, it, vi } from 'vitest';

describe('sk-accordion', () => {
  it('renders collapsed with the label in the trigger', async () => {
    const { root } = await render(
      <sk-accordion label="Story">
        <p>Hidden copy</p>
      </sk-accordion>,
    );

    const trigger = root.shadowRoot?.querySelector('button');
    const panel = root.shadowRoot?.querySelector('.panel');

    expect(trigger?.textContent).toContain('Story');
    expect(trigger?.getAttribute('aria-expanded')).toBe('false');
    expect(panel?.hasAttribute('hidden')).toBe(true);
  });

  it('renders expanded when open is set', async () => {
    const { root } = await render(<sk-accordion label="Story" open></sk-accordion>);

    const trigger = root.shadowRoot?.querySelector('button');
    const panel = root.shadowRoot?.querySelector('.panel');

    expect(trigger?.getAttribute('aria-expanded')).toBe('true');
    expect(panel?.hasAttribute('hidden')).toBe(false);
  });

  it('links the trigger and the panel for assistive technology', async () => {
    const { root } = await render(<sk-accordion label="Story"></sk-accordion>);

    const trigger = root.shadowRoot?.querySelector('button');
    const panel = root.shadowRoot?.querySelector('.panel');

    expect(trigger?.getAttribute('aria-controls')).toBe(panel?.getAttribute('id'));
    expect(panel?.getAttribute('aria-labelledby')).toBe(trigger?.getAttribute('id'));
    expect(panel?.getAttribute('role')).toBe('region');
  });

  it('toggles and emits skToggle on click', async () => {
    const { root, waitForChanges } = await render(<sk-accordion label="Story"></sk-accordion>);
    const accordion = root as HTMLSkAccordionElement;

    const handler = vi.fn();
    root.addEventListener('skToggle', handler);

    const trigger = root.shadowRoot?.querySelector('button') as HTMLButtonElement;
    trigger.click();
    await waitForChanges();

    expect(accordion.open).toBe(true);
    expect(handler).toHaveBeenCalledTimes(1);
    expect((handler.mock.calls[0][0] as CustomEvent).detail).toEqual({ open: true });

    trigger.click();
    await waitForChanges();

    expect(accordion.open).toBe(false);
    expect(handler).toHaveBeenCalledTimes(2);
  });

  it('follows the open prop when a parent changes it', async () => {
    const { root, waitForChanges } = await render(<sk-accordion label="Story" open></sk-accordion>);
    const accordion = root as HTMLSkAccordionElement;

    accordion.open = false;
    await waitForChanges();

    expect(root.shadowRoot?.querySelector('button')?.getAttribute('aria-expanded')).toBe('false');
  });

  it('does not toggle when disabled', async () => {
    const { root, waitForChanges } = await render(<sk-accordion label="Story" disabled></sk-accordion>);
    const accordion = root as HTMLSkAccordionElement;

    const handler = vi.fn();
    root.addEventListener('skToggle', handler);

    const trigger = root.shadowRoot?.querySelector('button') as HTMLButtonElement;
    expect(trigger.hasAttribute('disabled')).toBe(true);
    trigger.click();
    await waitForChanges();

    expect(accordion.open).toBe(false);
    expect(handler).not.toHaveBeenCalled();
  });
});
