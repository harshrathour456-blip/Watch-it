const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.className = 'msg';

  const data = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    message: form.message.value
  };

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();

    if (res.ok) {
      msg.textContent = result.message;                    // success message
      msg.className = 'msg ok';
      form.reset();
    } else {
      msg.textContent = result.message;                    // validation message from the server
      msg.className = 'msg err';
    }
  } catch (err) {
    msg.textContent = 'Could not send. Please try again.';
    msg.className = 'msg err';
  }
});
