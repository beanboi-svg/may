const signatureName = document.querySelector('.signature-name');

if (signatureName) {
    signatureName.addEventListener('mouseenter', () => {
        signatureName.classList.add('is-hoey');
    });

    signatureName.addEventListener('mouseleave', () => {
        signatureName.classList.remove('is-hoey');
    });

    signatureName.addEventListener('pointerup', (event) => {
        if (event.pointerType === 'mouse') {
            return;
        }

        signatureName.classList.toggle('is-hoey');
    });
}
