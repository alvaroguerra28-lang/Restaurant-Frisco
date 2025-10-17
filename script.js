document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Merci pour votre message ! 🍕 Nous vous répondrons bientôt.');
  e.target.reset();
});
