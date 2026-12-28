(() => {
  const id = 'G-F9WHZLZEY3';
  const key = 'ohmyload:analytics:v1';
  const panel = document.getElementById('consent');
  const settings = document.getElementById('privacy');
  let active = false;
  function gtag() { window.dataLayer.push(arguments); }
  function enable() {
    if (active) return;
    active = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', id, {
      cookie_domain: 'none', cookie_path: '/ohmyload/', cookie_prefix: 'oml',
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  function choose(choice) {
    panel.hidden = true;
    try { localStorage.setItem(key, choice); } catch {}
    if (choice === 'yes') return enable();
    window['ga-disable-' + id] = true;
    active = false;
    for (const pair of document.cookie.split(';')) {
      const name = pair.split('=')[0].trim();
      if (name.startsWith('oml_ga')) document.cookie = name + '=; Max-Age=0; Path=/ohmyload/';
    }
    if (window.dataLayer) location.reload();
  }
  settings.onclick = () => {
    panel.hidden = false;
    document.getElementById('decline').focus();
  };
  document.getElementById('allow').onclick = () => choose('yes');
  document.getElementById('decline').onclick = () => choose('no');
  document.querySelectorAll('.download').forEach(link => {
    link.addEventListener('click', () => {
      if (active) gtag('event', 'comic_pdf_click', {
        comic_language: link.lang, file_name: link.getAttribute('href')
      });
    });
  });
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  if (choice === 'yes') enable();
  else if (choice !== 'no') panel.hidden = false;
})();
