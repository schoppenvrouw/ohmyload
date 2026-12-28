(() => {
  const panel = document.getElementById('consent');
  const settings = document.getElementById('privacy');
  function choose(choice) {
    panel.hidden = true;
    try { localStorage.setItem(consentKey, choice); } catch {}
    if (choice === 'yes') return enableAnalytics();
    if (!analyticsActive) return;
    analyticsActive = false;
    window['ga-disable-G-F9WHZLZEY3'] = true;
    for (const pair of document.cookie.split(';')) {
      const name = pair.split('=')[0].trim();
      if (name.startsWith('oml_ga')) document.cookie = name + '=; Max-Age=0; Path=/ohmyload/';
    }
    location.reload();
  }
  settings.onclick = () => {
    panel.hidden = false;
    document.getElementById('decline').focus();
  };
  document.getElementById('allow').onclick = () => choose('yes');
  document.getElementById('decline').onclick = () => choose('no');
  document.querySelectorAll('.download').forEach(link => {
    link.addEventListener('click', () => {
      if (analyticsActive) gtag('event', 'comic_pdf_click', {
        comic_language: link.lang, file_name: link.getAttribute('href')
      });
    });
  });
  panel.hidden = ['yes','no'].includes(analyticsChoice);
})();
