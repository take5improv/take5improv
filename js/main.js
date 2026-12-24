// Form delivery (web3forms.com). Paste the access key for the inbox that should
// receive messages between the quotes. Both forms on the site use it.
const WEB3FORMS_KEY = '01a5bc55-8240-46c3-843e-61776c4bc14c';

// Phone menu
const menu = document.getElementById('menu');
const menuButton = document.querySelector('.menu-button');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });

// Contact form and class signup
document.querySelectorAll('.js-form').forEach((form) => {
  const message = form.querySelector('.form-message');
  const button = form.querySelector('button');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!WEB3FORMS_KEY) {
      message.textContent = 'This form isn’t connected yet. Please email contact@take5improv.com.';
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    data.access_key = WEB3FORMS_KEY;
    // Start the email's subject with the chosen topic's tag, such as [BoxOffice]
    const tag = form.querySelector('select[name="topic"] option:checked')?.dataset.tag;
    if (tag) data.subject = `${tag} ${data.subject}`;
    button.disabled = true;
    message.textContent = '';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      message.textContent = message.dataset.thanks;
    } catch (error) {
      message.textContent = 'Sorry, that could not be sent. Please try again in a few minutes, or email contact@take5improv.com.';
    }
    button.disabled = false;
  });
});
