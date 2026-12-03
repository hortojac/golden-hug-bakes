const inquiryForm = document.querySelector('[data-inquiry-form]');
if (inquiryForm) {
  const address = document.querySelector('[data-inquiry-address]').getAttribute('href');
  const detailsInput = inquiryForm.elements.namedItem('details');

  detailsInput.addEventListener('input', () => detailsInput.setCustomValidity(''));
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(inquiryForm);
    const details = fields.get('details').trim();
    if (!details) {
      detailsInput.setCustomValidity('Enter a few details about your order.');
      detailsInput.reportValidity();
      return;
    }
    if (!inquiryForm.reportValidity()) return;

    const lines = ['Hi Golden Hug Bakes,', '', details];
    const date = fields.get('date');
    if (date) lines.push('', 'Date needed: ' + date);
    lines.push('', 'I agree that Golden Hug Bakes may use my inquiry and reply address to respond about this order.');
    const subject = encodeURIComponent('Golden Hug Bakes order inquiry');
    const body = encodeURIComponent(lines.join('\r\n'));
    window.location.href = address + '?subject=' + subject + '&body=' + body;
  });
  inquiryForm.hidden = false;
}

const dialog = document.querySelector('.photo-dialog');
const modalImage = dialog.querySelector('img');
const modalCaption = dialog.querySelector('#photo-caption');
let photoTrigger;
for (const link of document.querySelectorAll('.gallery-grid a')) {
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    photoTrigger = link;
    modalImage.src = link.href;
    modalImage.alt = link.querySelector('img').alt.replace(/^Enlarge photo of /, '');
    modalCaption.textContent = link.closest('figure').querySelector('figcaption').textContent;
    dialog.showModal();
  });
}

dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener('close', () => photoTrigger?.focus());
