const editableInputTypes = new Set(['text', 'search', 'tel', 'number']);

window.addEventListener('keydown', (event) => {
  if (
    event.defaultPrevented || event.isComposing ||
    event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
    event.key !== ',' ||
    (event.code !== 'NumpadDecimal' && event.code !== 'NumpadComma')
  ) {
    return;
  }

  const field = event.composedPath()[0];
  const isSupportedField = field instanceof HTMLTextAreaElement ||
    (field instanceof HTMLInputElement && editableInputTypes.has(field.type));

  if (!isSupportedField || field.readOnly || field.matches(':disabled')) {
    return;
  }

  // Chromium's editing command preserves the selection, undo, and input events.
  if (document.execCommand('insertText', false, '.')) {
    event.preventDefault();
  }
}, { capture: true });
