// External script to attach the WhatsApp invite link to site buttons
(function() {
  const waInvite = 'https://chat.whatsapp.com/EMEqgOFF1ik3H8oqMJdqBO';

  function attachWhatsAppLinks() {
    const links = document.querySelectorAll('a.whatsapp-link');
    links.forEach(a => {
      try {
        a.setAttribute('href', waInvite);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      } catch (e) {
        // ignore
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachWhatsAppLinks);
  } else {
    attachWhatsAppLinks();
  }
})();
