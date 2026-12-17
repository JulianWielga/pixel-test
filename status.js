const pixel = document.querySelector('.pixel');
const status = document.querySelector('#status');
const show = (loaded) => {
    status.textContent = loaded
        ? 'Piksel załadowany, ta odsłona powinna się policzyć.'
        : 'Piksel się nie załadował. Najczęściej winna jest blokada reklam.';
};
if (pixel.complete) {
    show(pixel.naturalWidth > 0);
} else {
    pixel.addEventListener('load', () => show(true));
    pixel.addEventListener('error', () => show(false));
}
