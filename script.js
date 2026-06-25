const button = document.getElementById('demo-btn');

if (button) {
  button.addEventListener('click', () => {
    const message = 'Brickly concept ready for your next iteration.';
    button.textContent = message;
    button.disabled = true;
  });
}
