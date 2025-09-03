const myTextarea = document.getElementById('my-textarea');
const charCountSpan = document.getElementById('char-count');
const maxLength = myTextarea.getAttribute('maxlength');

myTextarea.addEventListener('input', () => {
    const currentLength = myTextarea.value.length;
    charCountSpan.textContent = currentLength;

    if (currentLength > maxLength * 0.9) {
        charCountSpan.style.color = 'black';
    } else if (currentLength === parseInt(maxLength)) {
        charCountSpan.style.color = 'red';
    } else {
        charCountSpan.style.color = '#555';
    }
});