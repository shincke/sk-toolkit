/**
 * Focus helpers for overlays (`sk-modal`).
 *
 * Overlay content mixes light DOM that is slotted into the overlay with other `sk-*` elements, which keep
 * their native controls inside a shadow root. `querySelectorAll` cannot see through either of those, so these
 * helpers walk slots and open shadow roots.
 */

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  '[tabindex]',
  '[contenteditable="true"]',
].join(',');

const isFocusable = (element: HTMLElement): boolean => {
  if (!element.matches(FOCUSABLE_SELECTOR)) {
    return false;
  }

  if (element.hasAttribute('disabled') || element.getAttribute('aria-hidden') === 'true') {
    return false;
  }

  const tabindex = element.getAttribute('tabindex');
  if (tabindex !== null && Number(tabindex) < 0) {
    return false;
  }

  return true;
};

const collectFrom = (node: Node, found: HTMLElement[]) => {
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return;
  }

  const element = node as HTMLElement;

  if (element.tagName === 'SLOT') {
    (element as HTMLSlotElement).assignedNodes({ flatten: true }).forEach((assigned) => collectFrom(assigned, found));
    return;
  }

  if (isFocusable(element)) {
    found.push(element);
  }

  // With a shadow root, light DOM children are reached through the slots in its template.
  const children = element.shadowRoot ? element.shadowRoot.children : element.children;
  Array.from(children).forEach((child) => collectFrom(child, found));
};

/**
 * Tabbable elements inside `root` in DOM order, including the ones behind slots and shadow roots.
 */
export const getDeepFocusableElements = (root: ParentNode): HTMLElement[] => {
  const found: HTMLElement[] = [];
  Array.from(root.children).forEach((child) => collectFrom(child, found));
  return [...new Set(found)];
};

/**
 * `document.activeElement`, resolved through shadow roots down to the control that really has focus.
 */
export const getDeepActiveElement = (): HTMLElement | null => {
  let active = document.activeElement as HTMLElement | null;

  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement as HTMLElement;
  }

  return active;
};

/**
 * Moves focus to `element`. Elements exposing a `setFocus()` method (form-associated `sk-*` controls) are
 * focused through it, because `focus()` on their host does not reach the native control.
 */
export const focusElement = (element: HTMLElement | null | undefined) => {
  if (!element) {
    return;
  }

  const withSetFocus = element as HTMLElement & { setFocus?: () => Promise<void> };
  if (typeof withSetFocus.setFocus === 'function') {
    void withSetFocus.setFocus();
    return;
  }

  element.focus();
};
