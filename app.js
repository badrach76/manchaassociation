document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName').value.trim();
      feedback.textContent = `شكراً لك ${name}، تم استلام طلبك بنجاح وسيتواصل معك مكتب الجمعية قريباً.`;
      form.reset();
    });
  }
});
