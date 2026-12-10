/* Star People Studio: zgody na cookies, pomiar i formularze.
   Identyfikatory narzędzi wpisuje się tylko tutaj. Dopóki identyfikator ma wartość
   przykładową (XXXX), dane narzędzie się nie uruchamia. */
(function () {
  'use strict';
  var CFG = {
    ga4: 'G-XXXXXXXXXX',                       /* Google Analytics 4, identyfikator pomiaru */
    clarity: 'XXXXXXXXXX',                     /* Microsoft Clarity, identyfikator projektu */
    linkedin: 'XXXXXXX',                       /* LinkedIn Insight Tag, partner ID */
    formspree: 'https://formspree.io/f/XXXXXXXX', /* formularz audytu i kontaktu */
    mailerlite: 'https://assets.mailerlite.com/jsonp/XXXXXX/forms/XXXXXXXXXX/subscribe', /* zapis na listę kontrolną */
    newsletter: 'https://assets.mailerlite.com/jsonp/XXXXXX/forms/XXXXXXXXXX/subscribe' /* blog na e-mail: osobny formularz MailerLite */
  };
  var KEY = 'sp_consent', VER = 1, MAX_AGE = 365 * 24 * 3600 * 1000;
  var isSet = function (v) { return v && !/XXXX/.test(v); };
  var w = window, d = document;

  /* ---------- zapis zgody ---------- */
  function readConsent() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!c || c.v !== VER || (Date.now() - c.t) > MAX_AGE) return null;
      return c;
    } catch (e) { return null; }
  }
  function saveConsent(a, m) {
    var c = { v: VER, a: !!a, m: !!m, t: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    return c;
  }

  /* ---------- narzędzia uruchamiane po zgodzie ---------- */
  var loaded = {};
  function addScript(src) { var s = d.createElement('script'); s.async = true; s.src = src; d.head.appendChild(s); }
  function startAnalytics() {
    if (loaded.a) return; loaded.a = true;
    if (isSet(CFG.ga4)) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = function () { w.dataLayer.push(arguments); };
      w.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
      w.gtag('js', new Date());
      w.gtag('config', CFG.ga4, { anonymize_ip: true });
      addScript('https://www.googletagmanager.com/gtag/js?id=' + CFG.ga4);
    }
    if (isSet(CFG.clarity)) {
      (function (c, l, a, r, i) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        var t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
        var y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(w, d, 'clarity', 'script', CFG.clarity);
      w.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    }
  }
  function startMarketing() {
    if (loaded.m) return; loaded.m = true;
    if (isSet(CFG.linkedin)) {
      w._linkedin_partner_id = CFG.linkedin;
      w._linkedin_data_partner_ids = w._linkedin_data_partner_ids || [];
      w._linkedin_data_partner_ids.push(CFG.linkedin);
      if (!w.lintrk) { w.lintrk = function (a, b) { w.lintrk.q.push([a, b]); }; w.lintrk.q = []; }
      addScript('https://snap.licdn.com/li.lms-analytics/insight.min.js');
    }
  }
  function apply(c) {
    if (!c) return;
    if (c.a) startAnalytics();
    if (c.m) startMarketing();
  }

  /* ---------- zdarzenia ---------- */
  function track(name, params) {
    var c = readConsent();
    if (!c || !c.a) return;
    if (w.gtag && isSet(CFG.ga4)) w.gtag('event', name, params || {});
    if (w.clarity && isSet(CFG.clarity)) w.clarity('event', name);
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href');
    if (/^mailto:/i.test(h)) track('kontakt_email');
    else if (/^tel:/i.test(h)) track('kontakt_telefon');
    else if (/linkedin\.com\/in\//i.test(h)) track('profil_linkedin', { link_url: h });
    else if (/(\/blog\/|formularz-ktory-sam-trafia-do-crm|jak-sprawdzic-czy-ai-poleca-twoja-firme|linkedin-zarzadu-od-czego-zaczac)/.test(h)) track('wpis_blog', { link_url: h });
  });

  /* ---------- baner zgód ---------- */
  var css = '' +
    '.spc,.spc *{box-sizing:border-box}.spc{position:fixed;left:16px;bottom:16px;z-index:9999;max-width:440px;width:calc(100% - 32px);background:#FFFFFF;color:#1B2440;border-radius:8px;box-shadow:0 12px 40px rgba(27,36,64,.28);font-family:Jost,sans-serif;font-size:15px;line-height:1.55;padding:22px 22px 18px}' +
    '.spc h2{margin:0 0 6px;font-size:19px;font-weight:600;line-height:1.3}' +
    '.spc p{margin:0 0 14px;color:#4A5370}' +
    '.spc a{color:#C42F27}' +
    '.spc-btns{display:flex;gap:10px;flex-wrap:wrap}' +
    '.spc-btn{flex:1 1 140px;font:inherit;font-weight:600;font-size:15px;padding:12px 14px;border-radius:8px;border:2px solid #1B2440;background:#1B2440;color:#FFFFFF;cursor:pointer}' +
    '.spc-btn:hover{background:#2A3560;border-color:#2A3560}' +
    '.spc-link{display:inline-block;margin-top:12px;font:inherit;font-size:14px;background:none;border:0;padding:0;color:#1B2440;text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
    '.spc-opts{margin:0 0 14px;padding:0;list-style:none;border-top:1px solid #E6DED9}' +
    '.spc-opts li{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #E6DED9}' +
    '.spc-opts input{width:18px;height:18px;margin-top:3px;flex-shrink:0;accent-color:#D6302B}' +
    '.spc-opts b{display:block;font-weight:600}' +
    '.spc-opts span{font-size:13.5px;color:#4A5370}' +
    '.spc :focus-visible{outline:3px solid #F59A2B;outline-offset:2px}' +
    '@media (max-width:520px){.spc{left:8px;bottom:8px;width:calc(100% - 16px);padding:18px 16px 14px}}';
  var box;
  function policyHref() {
    var a = d.querySelector('a[href*="polityka-prywatnosci"]');
    return a ? a.getAttribute('href') : 'polityka-prywatnosci.html';
  }
  function close() { if (box) { box.remove(); box = null; } }
  function decide(a, m) {
    var prev = readConsent();
    var c = saveConsent(a, m);
    close();
    /* cofnięcie zgody wymaga przeładowania, żeby wyłączyć wczytane już narzędzia */
    if (prev && ((prev.a && !a) || (prev.m && !m))) { location.reload(); return; }
    apply(c);
  }
  function show(withOptions) {
    close();
    if (!d.getElementById('spc-css')) { var st = d.createElement('style'); st.id = 'spc-css'; st.textContent = css; d.head.appendChild(st); }
    var c = readConsent() || { a: false, m: false };
    box = d.createElement('div');
    box.className = 'spc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'spc-t');
    box.innerHTML =
      '<h2 id="spc-t">Pliki cookies</h2>' +
      '<p>Używamy narzędzi analitycznych (Google Analytics, Microsoft Clarity) i LinkedIn Insight Tag, żeby wiedzieć, jak korzystasz ze strony i z jakich firm są odwiedzający. Uruchamiamy je dopiero po Twojej zgodzie. Szczegóły w <a href="' + policyHref() + '">polityce prywatności</a>.</p>' +
      (withOptions ?
        '<ul class="spc-opts">' +
          '<li><input type="checkbox" checked disabled id="spc-n"><label for="spc-n"><b>Niezbędne</b><span>Działanie strony i zapamiętanie Twojego wyboru. Zawsze włączone.</span></label></li>' +
          '<li><input type="checkbox" id="spc-a"' + (c.a ? ' checked' : '') + '><label for="spc-a"><b>Analityczne</b><span>Google Analytics 4 i Microsoft Clarity: statystyki odwiedzin, mapy kliknięć, nagrania sesji bez wpisywanych danych.</span></label></li>' +
          '<li><input type="checkbox" id="spc-m"' + (c.m ? ' checked' : '') + '><label for="spc-m"><b>Marketingowe</b><span>LinkedIn Insight Tag: dane o firmach, branżach i stanowiskach odwiedzających, w zbiorczej formie.</span></label></li>' +
        '</ul>' +
        '<div class="spc-btns"><button type="button" class="spc-btn" data-spc="save">Zapisz wybór</button><button type="button" class="spc-btn" data-spc="all">Akceptuję wszystkie</button></div>'
      :
        '<div class="spc-btns"><button type="button" class="spc-btn" data-spc="none">Odrzucam</button><button type="button" class="spc-btn" data-spc="all">Akceptuję wszystkie</button></div>' +
        '<button type="button" class="spc-link" data-spc="opts">Wybieram ustawienia</button>');
    d.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-spc]'); if (!b) return;
      var k = b.getAttribute('data-spc');
      if (k === 'all') decide(true, true);
      else if (k === 'none') decide(false, false);
      else if (k === 'opts') show(true);
      else if (k === 'save') decide(d.getElementById('spc-a').checked, d.getElementById('spc-m').checked);
    });
    if (withOptions) { var first = box.querySelector('input:not([disabled])'); if (first) first.focus({ preventScroll: true }); }
  }
  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.sp-cookie-open');
    if (b) { e.preventDefault(); show(true); }
  });

  /* ---------- formularze ---------- */
  function msg(form, text, ok) {
    var m = form.querySelector('.sp-form-msg');
    if (!m) { m = d.createElement('p'); m.className = 'sp-form-msg'; m.setAttribute('role', 'status'); m.style.cssText = 'margin:8px 0 0;font-size:15px;font-weight:600;grid-column:1/-1;flex-basis:100%'; form.appendChild(m); }
    m.textContent = text;
    m.style.color = ok ? '' : '#F5D0C8';
    if (form.getAttribute('data-sp-form') === 'audyt') m.style.color = ok ? '#1C7A43' : '#B23A2E';
  }
  function busy(form, on) { var b = form.querySelector('button[type=submit]'); if (b) { b.disabled = on; b.style.opacity = on ? '.6' : ''; } }
  d.addEventListener('submit', function (e) {
    var f = e.target, kind = f.getAttribute('data-sp-form');
    if (!kind) return;
    e.preventDefault();
    if (f.querySelector('[name=_gotcha]') && f.querySelector('[name=_gotcha]').value) return;
    var url = (kind === 'audyt' || kind === 'wspolpraca') ? CFG.formspree : (kind === 'newsletter' ? CFG.newsletter : CFG.mailerlite);
    if (!isSet(url)) { msg(f, 'Formularz zostanie podłączony przed publikacją strony. Napisz do nas: contact@starpeoplestudio.com', false); return; }
    busy(f, true);
    var data = new FormData(f);
    if (kind === 'lista' || kind === 'newsletter') {
      var email = data.get('email'); data = new FormData();
      data.append('fields[email]', email); data.append('ml-submit', '1'); data.append('anticsrf', 'true');
      /* osobna, dobrowolna zgoda marketingowa: pole własne w MailerLite o nazwie zgoda_marketingowa */
      var mk = d.querySelector('[name=marketing][form=' + (f.id || '_') + ']') || f.querySelector('[name=marketing]') || f.querySelector('[name=zgoda_marketingowa]');
      data.append('fields[zgoda_marketingowa]', mk && mk.checked ? 'tak' : 'nie');
    }
    fetch(url, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.success !== false, j: j }; }); })
      .then(function (res) {
        busy(f, false);
        if (!res.ok) throw new Error('send');
        f.reset();
        var mk2 = d.querySelector('[name=marketing][form=' + (f.id || '_') + ']'); if (mk2) mk2.checked = false;
        if (kind === 'wspolpraca') {
          msg(f, 'Dziękujemy. Propozycja dotarła, odpowiemy w ciągu dwóch dni roboczych.', true);
          track('generate_lead', { form: 'wspolpraca' });
        } else if (kind === 'newsletter') {
          msg(f, 'Sprawdź skrzynkę: wysłaliśmy link do potwierdzenia zapisu.', true);
          track('sign_up', { method: 'blog_newsletter' });
        } else if (kind === 'audyt') {
          msg(f, 'Dziękujemy. Zgłoszenie dotarło, odezwiemy się, żeby umówić rozmowę.', true);
          track('generate_lead', { form: 'audyt' });
        } else {
          msg(f, 'Sprawdź skrzynkę: wysłaliśmy wiadomość z prośbą o potwierdzenie zapisu. Po potwierdzeniu przyjdzie lista.', true);
          track('sign_up', { method: 'lista_kontrolna' });
        }
      })
      .catch(function () { busy(f, false); msg(f, 'Nie udało się wysłać. Spróbuj ponownie albo napisz na contact@starpeoplestudio.com', false); });
  });

  /* ---------- start ---------- */
  function init() {
    var c = readConsent();
    if (c) apply(c); else show(false);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
