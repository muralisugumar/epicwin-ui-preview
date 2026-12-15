const screenPicker = document.querySelector('#screen');
const widthPicker = document.querySelector('#width');
const frame = document.querySelector('iframe');
function fit() { frame.style.maxWidth = widthPicker.value; }
widthPicker.addEventListener('change', fit);
screenPicker.addEventListener('change', () => { frame.src = screenPicker.value; });
function sync() {
    const doc = frame.contentDocument;
    if (!doc || !doc.querySelector('.sample')) return;
    doc.querySelector('.sample').hidden = true;
    const page = doc.location.pathname.split('/').pop();
    screenPicker.value = page;
    frame.title = screenPicker.selectedOptions[0]?.textContent || 'Epicwin screen';
    const csv = doc.querySelector('#csv');
    if (csv && doc.location.hash === '#csv') csv.open = true;
    const menu = doc.querySelector('.mobile-menu');
    if (!menu) return;
    doc.addEventListener('click', event => { if (!menu.contains(event.target)) menu.open = false; });
    doc.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.open) {
            menu.open = false;
            menu.querySelector('summary').focus();
        }
    });
}
frame.addEventListener('load', sync);
sync();
fit();
