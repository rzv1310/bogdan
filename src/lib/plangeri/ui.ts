/**
 * Tiny page-level store shared by the article, the online form frame and the
 * mobile bar. It only holds interface state (never anything the reader typed).
 */
type Listener = () => void;
const listeners = new Set<Listener>();
let state = { formActive: false, request: null as null | { key: string; nonce: number } };

const emit = () => listeners.forEach((listener) => listener());
export const subscribeUi = (listener: Listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
export const getUi = () => state;

/** True while the reader is typing in the online form or the calculator. */
export function setFormActive(formActive: boolean) {
  if (state.formActive === formActive) return;
  state = { ...state, formActive };
  emit();
}

/** "Completează online" next to a model: open the form with that situation selected. */
export function requestGenerator(key: string) {
  state = { ...state, request: { key, nonce: (state.request?.nonce ?? 0) + 1 } };
  emit();
}

export function resetUi() {
  state = { formActive: false, request: null };
  emit();
}
