import { h, render } from '@stencil/vitest';
import { describe, expect, it, vi } from 'vitest';

import type { SkFormControlDetail } from '../../utils/form-control';

describe('sk-toggle', () => {
  it('renders unchecked by default', async () => {
    const { root } = await render(<sk-toggle></sk-toggle>);

    const button = root.shadowRoot?.querySelector('button');
    expect(button?.getAttribute('role')).toBe('switch');
    expect(button?.getAttribute('aria-checked')).toBe('false');
    expect(root.hasAttribute('checked')).toBe(false);
  });

  it('toggles checked state and emits event on click', async () => {
    const { root, waitForChanges } = await render(<sk-toggle></sk-toggle>);
    root.setAttribute('name', 'dark');
    const toggleRoot = root as HTMLSkToggleElement;

    const handler = vi.fn();
    root.addEventListener('skChange', (event: Event) => {
      handler((event as CustomEvent<SkFormControlDetail<boolean>>).detail);
    });

    const button = root.shadowRoot?.querySelector('button') as HTMLButtonElement;
    button.click();
    await waitForChanges();

    expect(toggleRoot.checked).toBe(true);
    expect(handler).toHaveBeenCalledWith({ name: 'dark', value: true });
  });

  it('does not toggle when disabled', async () => {
    const { root, waitForChanges } = await render(<sk-toggle disabled></sk-toggle>);

    const handler = vi.fn();
    root.addEventListener('skChange', handler);

    const button = root.shadowRoot?.querySelector('button') as HTMLButtonElement;
    button.click();
    await waitForChanges();

    expect(handler).not.toHaveBeenCalled();
  });

  it('exposes getInputReference as hidden checkbox', async () => {
    const { root } = await render(<sk-toggle checked></sk-toggle>);
    const toggleRoot = root as HTMLSkToggleElement;
    const reference = await toggleRoot.getInputReference();
    expect(reference.type).toBe('checkbox');
    expect(reference.checked).toBe(true);
  });
});