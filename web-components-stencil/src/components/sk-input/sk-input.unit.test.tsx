import { h, render } from '@stencil/vitest';
import { describe, expect, it, vi } from 'vitest';

import type { SkFormControlDetail } from '../../utils/form-control';

const expectDetail = (detail: SkFormControlDetail<string>, value: string, name = '') => {
  expect(detail).toEqual({ name, value });
};

describe('sk-input', () => {
  it('renders with empty value by default', async () => {
    const { root } = await render(<sk-input></sk-input>);
    const inputRoot = root as HTMLSkInputElement;

    const input = root.shadowRoot?.querySelector('input');
    expect(input?.value).toBe('');
    expect(inputRoot.value).toBe('');
  });

  it('renders with provided value', async () => {
    const { root } = await render(<sk-input value="test"></sk-input>);
    const inputRoot = root as HTMLSkInputElement;

    const input = root.shadowRoot?.querySelector('input');
    expect(input?.value).toBe('test');
    expect(inputRoot.value).toBe('test');
  });

  it('renders with label', async () => {
    const { root } = await render(<sk-input label="Email"></sk-input>);

    const label = root.shadowRoot?.querySelector('.label');
    expect(label?.textContent).toBe('Email');
  });

  it('emits skInput event on input', async () => {
    const { root, waitForChanges } = await render(<sk-input></sk-input>);
    root.setAttribute('name', 'email');
    const inputRoot = root as HTMLSkInputElement;

    const handler = vi.fn();
    root.addEventListener('skInput', (event: Event) => {
      handler((event as CustomEvent<SkFormControlDetail<string>>).detail);
    });

    const input = root.shadowRoot?.querySelector('input') as HTMLInputElement;
    input.value = 'hello';
    input.dispatchEvent(new Event('input'));
    await waitForChanges();

    expectDetail(handler.mock.calls[0][0], 'hello', 'email');
    expect(inputRoot.value).toBe('hello');
  });

  it('emits skChange event on change', async () => {
    const { root, waitForChanges } = await render(<sk-input></sk-input>);
    root.setAttribute('name', 'city');

    const handler = vi.fn();
    root.addEventListener('skChange', (event: Event) => {
      handler((event as CustomEvent<SkFormControlDetail<string>>).detail);
    });

    const input = root.shadowRoot?.querySelector('input') as HTMLInputElement;
    input.value = 'world';
    input.dispatchEvent(new Event('change'));
    await waitForChanges();

    expectDetail(handler.mock.calls[0][0], 'world', 'city');
  });

  it('exposes getInputReference', async () => {
    const { root } = await render(<sk-input></sk-input>);
    const inputRoot = root as HTMLSkInputElement;

    const reference = await inputRoot.getInputReference();
    expect(reference.tagName).toBe('INPUT');
  });

  it('renders error state with message', async () => {
    const { root } = await render(<sk-input error="Email is required"></sk-input>);

    const input = root.shadowRoot?.querySelector('input');
    const description = root.shadowRoot?.querySelector('.description.error');
    expect(input?.getAttribute('aria-invalid')).toBe('true');
    expect(description?.textContent).toBe('Email is required');
  });
});