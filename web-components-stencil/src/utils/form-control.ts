/**
 * Shared helpers for form-associated sk-* controls.
 */

export type SkFormControlDetail<T = string> = {
  name: string;
  value: T;
};

export const buildFormControlDetail = <T>(name: string | undefined, value: T): SkFormControlDetail<T> => ({
  name: name ?? '',
  value,
});

const canUseFormInternals = (internals?: ElementInternals) =>
  Boolean(internals && typeof internals.setFormValue === 'function');

export const syncFormValue = (internals: ElementInternals | undefined, value: string | File | FormData | null) => {
  if (!canUseFormInternals(internals)) {
    return;
  }

  internals!.setFormValue(value);
};

export const syncCheckboxFormValue = (internals: ElementInternals | undefined, checked: boolean, value = 'on') => {
  if (!canUseFormInternals(internals)) {
    return;
  }

  internals!.setFormValue(checked ? value : null);
};

export const applyCustomValidity = (internals: ElementInternals | undefined, message: string | undefined) => {
  if (!internals || typeof internals.setValidity !== 'function') {
    return;
  }

  if (message) {
    internals.setValidity({ customError: true }, message);
    return;
  }

  internals.setValidity({});
};