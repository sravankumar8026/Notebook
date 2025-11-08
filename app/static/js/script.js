document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('demoBtn');
  if (btn) {
    btn.addEventListener('click', () => alert('Hello — your app is running!'));
  }
});
