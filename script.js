// script.js - shared behavior for pages

// Simple "Get Started" button on Home
const startBtn = document.getElementById('startBtn');
if (startBtn) {
  startBtn.addEventListener('click', () => {
    window.location.href = 'courses.html';
  });
}

// Contact form handling
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('name')?.value || '';
  const email = document.getElementById('email')?.value || '';
  const message = document.getElementById('message')?.value || '';
  const status = document.getElementById('contactStatus');
  if (!name || !email || !message) {
    if (status) status.textContent = 'Please fill all fields.';
    return false;
  }
  // We are not sending email — just show a success message for now
  if (status) status.textContent = 'Message sent — thank you! (Demo only)';
  // reset form
  const form = document.getElementById('contactForm');
  if (form) form.reset();
  return false;
}
window.handleContact = handleContact; // expose to the contact form inline handler
