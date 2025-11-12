
document.addEventListener('DOMContentLoaded', () => {
    const blocks = [document.getElementById('block2'), document.getElementById('block4'), document.getElementById('block5')];
    const form = document.getElementById('alignForm');
    const savedAlign = localStorage.getItem('align');

    // Відновлюємо значення з localStorage
    if (savedAlign) {
        form.querySelector(`input[value="${savedAlign}"]`).checked = true;
        blocks.forEach(block => block.style.textAlign = savedAlign);
    } else {
        blocks.forEach(block => block.style.textAlign = 'left');
    }

    // Зберігаємо при події mouseout
    form.addEventListener('mouseout', () => {
        const selected = form.querySelector('input[name="align"]:checked');
        if (selected) {
            localStorage.setItem('align', selected.value);
            blocks.forEach(block => block.style.textAlign = selected.value);
        }
    });
});
