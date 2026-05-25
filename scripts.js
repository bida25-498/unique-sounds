document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('feedbackForm');

  if (!form) {
    return;
  }

  form.addEventListener('submit', function (event) {
    const ratingFeedback = document.getElementById('ratingFeedback');
    const ratingChecked = !!form.querySelector('input[name="rating"]:checked');

    if (ratingFeedback) {
      if (!ratingChecked) {
        ratingFeedback.classList.remove('d-none');
      } else {
        ratingFeedback.classList.add('d-none');
      }
    }

    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      event.preventDefault();

      const recipient = document.getElementById('recipientEmail')?.value || 'seanlethokwa@gmail.com';
      const name = document.getElementById('name')?.value || '';
      const email = document.getElementById('email')?.value || '';
      const service = document.getElementById('service')?.value || '';
      const message = document.getElementById('message')?.value || '';
      const rating = form.querySelector('input[name="rating"]:checked')?.value || '';

      const subject = encodeURIComponent(`Website Feedback from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nService: ${service}\nRating: ${rating}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

      const success = document.getElementById('feedbackSuccess');
      if (success) {
        success.classList.remove('d-none');
      }
      form.reset();
    }

    form.classList.add('was-validated');
  });
});
