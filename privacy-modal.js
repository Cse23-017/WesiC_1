/* =============================================
   PRIVACY-MODAL.JS — Privacy Policy popup
   Opens from any link with href="#privacy" or data-privacy,
   and when a page is loaded as page.html#privacy.
   Styles live in base.css (.privacy-dialog).

   TODO before launch:
   - Add a business email under "Your rights" once you have one.
   - Update the policy if you add analytics, cookies or new form services.
   ============================================= */
(() => {
  const UPDATED = '23 December 2026';

  const POLICY = `
    <h3>Who we are</h3>
    <p>Wesi Creations (“we”, “us”) is a construction and interior design company serving clients across Botswana. This policy explains how we handle personal information collected through this website, wesicreations.co.bw.</p>

    <h3>What we collect</h3>
    <p>When you send our contact form we receive:</p>
    <ul>
      <li>your full name and email address</li>
      <li>your phone number and project location, if you choose to give them</li>
      <li>the project type you select and the message you write</li>
    </ul>
    <p>If you phone or message us on WhatsApp, we also see your number and whatever you tell us.</p>

    <h3>How we use it</h3>
    <p>We use your details only to reply to your request, discuss your project, prepare a quote and keep a record of the enquiry. We do not sell your information, and we do not send marketing messages unless you ask for them.</p>

    <h3>Who else handles it</h3>
    <ul>
      <li><strong>EmailJS</strong> is the email service that delivers your form message to our inbox. It may process the message on servers outside Botswana.</li>
      <li><strong>Google Fonts</strong> and <strong>Font Awesome (cdnjs)</strong> supply the fonts and icons on our pages. When a page loads, these providers receive your IP address and browser details.</li>
    </ul>
    <p>At the moment this website does not use analytics or advertising cookies.</p>

    <h3>How long we keep it</h3>
    <p>We keep your details only for as long as needed to deal with your enquiry, deliver any project that follows, and meet our business and legal record-keeping needs. After that we delete them.</p>

    <h3>Your rights</h3>
    <p>Under Botswana’s Data Protection Act you can ask us what personal information we hold about you, ask us to correct it, ask us to delete it, or object to how we use it. To do so, call or message us on WhatsApp at +267 74 561 454, or send a message through the contact form.</p>

    <h3>Security</h3>
    <p>We take reasonable steps to protect your information, but no method of sending data over the internet is completely secure.</p>

    <h3>Children</h3>
    <p>This website is not meant for anyone under 18, and we do not knowingly collect information from children.</p>

    <h3>Changes to this policy</h3>
    <p>If we change how we handle personal information, we will update this page and the date below.</p>
    <p class="pd-updated">Last updated: ${UPDATED}</p>
  `;

  const dialog = document.createElement('dialog');
  dialog.className = 'privacy-dialog';
  dialog.setAttribute('aria-labelledby', 'privacy-title');
  dialog.innerHTML = `
    <div class="pd-head">
      <h2 id="privacy-title">Privacy Policy</h2>
      <button type="button" class="pd-close" aria-label="Close privacy policy">&times;</button>
    </div>
    <div class="pd-body">${POLICY}</div>
    <div class="pd-foot"><button type="button" class="btn btn-primary pd-ok">Close</button></div>
  `;
  document.body.appendChild(dialog);

  function openPolicy() {
    if (dialog.open) return;
    if (typeof dialog.showModal !== 'function') { alert('Please call or message us for our privacy policy.'); return; }
    dialog.showModal();
    dialog.querySelector('.pd-body').scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    history.replaceState(null, '', '#privacy');
  }

  function closePolicy() { if (dialog.open) dialog.close(); }

  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    if (location.hash === '#privacy') history.replaceState(null, '', location.pathname + location.search);
  });

  // Close on the X, the Close button, or a click on the dimmed backdrop
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('.pd-close, .pd-ok')) closePolicy();
  });

  // Any link to the policy opens the popup
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href="#privacy"], a[data-privacy]');
    if (!link) return;
    e.preventDefault();
    openPolicy();
  });

  if (location.hash === '#privacy') openPolicy();
})();
