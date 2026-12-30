/* =============================================
   CONTACT.JS — sends the quote form through EmailJS
   Replace the three YOUR_... values below with the IDs
   from your EmailJS dashboard (emailjs.com).
   ============================================= */
(() => {
  const CONFIG = {
    publicKey: 'CN5FOmYVREsVHwuJN',     // Account > API keys
    serviceId: 'service_z4wlwoi',     // Email Services
    templateId: 'template_emjx3t6'    // Email Templates
  };

  const form = document.getElementById('contactForm');
  if (!form) return;
  const status = document.getElementById('formStatus');
  const button = form.querySelector('button[type="submit"]');
  const message = form.elements.message;
  const counter = document.getElementById('charCount');
  const configured = !Object.values(CONFIG).some(v => v.startsWith('YOUR_'));
  let lastSent = 0;

  if (configured && window.emailjs) emailjs.init({ publicKey: CONFIG.publicKey });

  function show(text, type) {
    status.textContent = text;
    status.className = 'form-status' + (type ? ' ' + type : '');
  }

  message.addEventListener('input', () => {
    counter.textContent = message.value.length + ' / ' + message.maxLength;
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    // Spam trap: bots fill the hidden field, people never see it
    if (form.elements.website.value) { form.reset(); show('Thank you! We have received your message.', 'ok'); return; }

    if (Date.now() - lastSent < 30000) { show('Please wait a few seconds before sending another message.', 'err'); return; }
    if (!configured || !window.emailjs) { show('The form is not switched on yet. Please call or message us on WhatsApp instead.', 'err'); return; }

    button.disabled = true;
    button.textContent = 'Sending…';
    show('', '');
    try {
      await emailjs.sendForm(CONFIG.serviceId, CONFIG.templateId, form);
      lastSent = Date.now();
      form.reset();
      counter.textContent = '0 / ' + message.maxLength;
      show('Thank you! We have received your message and will reply soon.', 'ok');
    } catch (err) {
      show('Sorry, your message could not be sent. Please call +267 74 561 454 or message us on WhatsApp.', 'err');
    } finally {
      button.disabled = false;
      button.textContent = 'Send message';
    }
  });
})();
