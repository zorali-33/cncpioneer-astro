const maxBytes = 50 * 1024 * 1024;
const extensions = new Set(['pdf', 'step', 'stp', 'iges', 'igs', 'stl', 'dxf', 'dwg', 'zip']);

for (const form of document.querySelectorAll('[data-quote-form], form[action="/api/quote.php"]')) {
  const button = form.querySelector('button[type="submit"]');
  const buttonLabel = button.querySelector('[data-submit-label]');
  const defaultButtonLabel = buttonLabel.textContent;
  const drawing = form.querySelector('input[name="drawing"]');
  const fileName = form.querySelector('[data-file-name]');
  const status = form.querySelector('[data-quote-status]');
  const show = (message, state) => { status.textContent = message; status.dataset.state = state; };
  const requiredDrawingMessage = 'Please attach your 2D drawing or 3D CAD file before submitting.';
  let sending = false;
  const drawingError = () => {
    const file = drawing.files?.[0];
    if (!file) return requiredDrawingMessage;
    if (file.size < 1 || file.size > maxBytes || !extensions.has(file.name.split('.').pop().toLowerCase())) {
      return 'Attach a non-empty PDF, STEP, STP, IGES, IGS, STL, DXF, DWG or ZIP file, up to 50 MB.';
    }
    return '';
  };
  const updateSubmitState = () => {
    const error = drawingError();
    drawing.setCustomValidity(error);
    button.disabled = sending || Boolean(error);
    return error;
  };
  const updateFileName = () => {
    const file = drawing.files?.[0];
    fileName.textContent = file?.name || 'No file selected';
    fileName.title = file?.name || '';
  };
  drawing.addEventListener('invalid', () => {
    if (!drawing.files?.length) {
      drawing.setCustomValidity(requiredDrawingMessage);
      show(requiredDrawingMessage, 'error');
    }
  });
  drawing.addEventListener('change', () => {
    const error = updateSubmitState();
    if (!sending) show(error, error ? 'error' : '');
    updateFileName();
  });
  show(updateSubmitState(), 'info');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    const error = updateSubmitState();
    if (error) {
      show(error, 'error');
      drawing.reportValidity();
      return;
    }
    if (!form.reportValidity()) return;
    const body = new FormData(form);
    sending = true;
    button.disabled = true;
    buttonLabel.textContent = 'Sending…';
    show('Sending your enquiry. Please keep this page open.', 'pending');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60000);
    try {
      const response = await fetch(form.action, { method: 'POST', body, headers: { Accept: 'application/json' }, signal: controller.signal });
      if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('Your enquiry was not confirmed. Please email info@cncpioneer.com.');
      const result = await response.json();
      if (!response.ok || result.ok !== true || typeof result.id !== 'string' || !result.id) throw new Error(result.message || 'Your enquiry was not sent. Please email info@cncpioneer.com.');
      show(`Thank you. Your enquiry has been sent. Reference: ${result.id}`, 'success');
      form.reset();
      updateFileName();
    } catch (error) {
      show(error.name === 'AbortError' ? 'We could not confirm delivery. Please email info@cncpioneer.com before submitting again.' : error.message || 'Unable to send your enquiry. Please email info@cncpioneer.com.', 'error');
    } finally {
      clearTimeout(timer);
      sending = false;
      updateSubmitState();
      buttonLabel.textContent = defaultButtonLabel;
      status.focus();
    }
  });
}
