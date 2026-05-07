/* ================================================================
   CMD STUDIO — MAIN.JS  v3.0
   Premium interactions · propre · commenté · optimisé
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAV SCROLL ── */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 44);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── 2. HAMBURGER ── */
  const ham  = document.getElementById('hamburger');
  const menu = document.getElementById('navMenu');
  if (ham && menu) {
    const toggle = (open) => {
      ham.classList.toggle('open', open);
      menu.classList.toggle('open', open);
      ham.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    ham.addEventListener('click', () => toggle(!menu.classList.contains('open')));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  }

  /* ── 3. SCROLL REVEAL ── */
  const els = document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale');
  if (els.length && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => obs.observe(el));
  } else {
    els.forEach(el => el.classList.add('visible'));
  }

  /* ── 4. COMPTEURS ANIMÉS ── */
  function counter(el, target, prefix, suffix, dur) {
    const t0 = performance.now();
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1);
      const v = Math.round((1 - Math.pow(1 - p, 3)) * target);
      el.textContent = prefix + v + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    const cObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target, t = el.textContent.trim();
        if (t.includes('–')) return;
        const plus = t.startsWith('+'), pct = t.includes('%');
        const n = parseInt(t.replace(/\D/g,''), 10);
        if (!isNaN(n)) counter(el, n, plus ? '+' : '', pct ? '%' : '', 1400);
        cObs.unobserve(el);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('.hero-stat-num').forEach(el => cObs.observe(el));
  }

  /* ── 5. PARALLAX LÉGER ── */
  const isDesktop = window.matchMedia('(min-width:900px)').matches;
  const noMotion  = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (isDesktop && !noMotion) {
    const heroBg   = document.querySelector('.hero-bg');
    const heroGrid = document.querySelector('.hero-grid');
    const heroImg  = document.querySelector('.hero-img-frame img');
    const heroSec  = document.querySelector('.hero');
    let tick = false;
    window.addEventListener('scroll', () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (heroBg)   heroBg.style.transform   = `translateY(${y * 0.18}px)`;
        if (heroGrid) heroGrid.style.transform  = `translateY(${y * 0.1}px)`;
        if (heroImg && heroSec && y < heroSec.offsetHeight)
          heroImg.style.transform = `scale(1.06) translateY(${y * 0.06}px)`;
        tick = false;
      });
    }, { passive: true });
  }

  /* ── 6. CURSOR GLOW ── */
  if (isDesktop && !noMotion) {
    const glow = Object.assign(document.createElement('div'), { className: 'cursor-glow' });
    document.body.appendChild(glow);
    let mx=0,my=0,gx=0,gy=0;
    document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; });
    document.addEventListener('mouseleave', () => glow.style.opacity='0');
    document.addEventListener('mouseenter', () => glow.style.opacity='1');
    (function lerp(){ gx+=(mx-gx)*0.07; gy+=(my-gy)*0.07; glow.style.left=gx+'px'; glow.style.top=gy+'px'; requestAnimationFrame(lerp); })();
  }

  /* ── 7. FAQ ── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-question');
    if (!q) return;
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-question')?.setAttribute('aria-expanded','false'); });
      if (!open) { item.classList.add('open'); q.setAttribute('aria-expanded','true'); }
    });
    q.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') { e.preventDefault(); q.click(); } });
  });

  /* ── 8. FORMULAIRE ── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      const ok  = document.getElementById('formSuccess');
      if (btn) { btn.classList.add('btn-loading'); btn.textContent='Envoi…'; btn.disabled=true; }
      setTimeout(() => {
        if (ok) {
          form.style.transition='opacity .3s,transform .3s';
          form.style.opacity='0'; form.style.transform='translateY(-12px)';
          setTimeout(()=>{ form.style.display='none'; ok.classList.add('show'); }, 320);
        }
      }, 1200);
    });
    form.querySelectorAll('[required]').forEach(f => {
      f.addEventListener('blur', () => { f.style.borderColor = f.value.trim() ? 'rgba(74,222,128,.5)' : 'rgba(248,113,113,.5)'; });
      f.addEventListener('focus', () => { f.style.borderColor=''; });
    });
  }

  /* ── 9. COOKIES ── */
  const banner  = document.getElementById('cookieBanner');
  const accept  = document.getElementById('cookieAccept');
  const decline = document.getElementById('cookieDecline');
  if (banner) {
    if (localStorage.getItem('cmd_cookies')) banner.classList.add('hidden');
    const close = () => {
      banner.style.transition='opacity .3s,transform .3s';
      banner.style.opacity='0'; banner.style.transform='translateX(-50%) translateY(16px)';
      setTimeout(()=>banner.classList.add('hidden'), 350);
    };
    accept?.addEventListener('click',  ()=>{ localStorage.setItem('cmd_cookies','accepted');  close(); });
    decline?.addEventListener('click', ()=>{ localStorage.setItem('cmd_cookies','declined'); close(); });
  }

  /* ── 10. CHATBOT ── */
  const toggle  = document.getElementById('chatToggle');
  const bubble  = document.getElementById('chatBubble');
  const closeB  = document.getElementById('chatClose');
  const msgs    = document.getElementById('chatMessages');
  const inp     = document.getElementById('chatInput');
  const send    = document.getElementById('chatSend');
  const lang    = document.documentElement.lang || 'fr';

  const QA = [
    { k:['prix','tarif','coût','combien','price','cost'],
      fr:'Nos forfaits débutent à 990€ pour un site vitrine. Devis gratuit et personnalisé !',
      en:'Our packages start from €990. Free personalised quote!' },
    { k:['délai','livraison','temps','deadline','time'],
      fr:'Site vitrine : 2–4 semaines. E-commerce ou app web : 4–12 semaines selon complexité.',
      en:'Showcase site: 2–4 weeks. E-commerce or web app: 4–12 weeks.' },
    { k:['seo','référencement','google','visibilité','ranking'],
      fr:'Chaque site inclut le SEO de base. Forfaits SEO mensuel disponibles pour vous positionner durablement.',
      en:'Every site includes basic SEO. Monthly SEO packages available for long-term rankings.' },
    { k:['contact','joindre','appel','whatsapp','email'],
      fr:'Appelez-nous au 06.95.63.75.92, écrivez sur WhatsApp, ou utilisez le formulaire. Réponse sous 24h.',
      en:'Call us at 06.95.63.75.92, WhatsApp, or the contact form. Reply within 24h.' },
    { k:['service','offre','propose','site','ecommerce','app'],
      fr:'Sites vitrines, e-commerce, apps web, SEO, CRM et contenu digital — tout pour votre présence en ligne.',
      en:'Showcase sites, e-commerce, web apps, SEO, CRM & digital content — everything for your online presence.' },
    { k:['garantie','maintenance','support','après','after'],
      fr:'3 mois de maintenance incluse après livraison. Forfaits mensuels disponibles ensuite.',
      en:'3 months of maintenance included. Monthly support packages available afterwards.' },
  ];

  function getReply(txt) {
    const t = txt.toLowerCase();
    const qa = QA.find(q => q.k.some(k => t.includes(k)));
    return qa ? (lang==='en' ? qa.en : qa.fr)
      : (lang==='en' ? "I didn't catch that. Contact us on WhatsApp: 06.95.63.75.92!" 
                     : "Je n'ai pas compris. Contactez-nous sur WhatsApp : 06.95.63.75.92 !");
  }

  function addMsg(txt, type) {
    if (!msgs) return;
    const m = Object.assign(document.createElement('div'), { className:`chat-msg ${type}`, textContent:txt });
    msgs.appendChild(m);
    setTimeout(() => msgs.scrollTo({ top:msgs.scrollHeight, behavior:'smooth' }), 40);
  }

  function addTyping() {
    const t = document.createElement('div');
    t.className='chat-msg bot chat-typing'; t.id='typingDot';
    t.innerHTML='<span class="dot-pulse"></span><span class="dot-pulse"></span><span class="dot-pulse"></span>';
    msgs?.appendChild(t);
    msgs?.scrollTo({ top:msgs.scrollHeight, behavior:'smooth' });
    return t;
  }

  function handleSend() {
    const v = inp?.value.trim(); if (!v) return;
    addMsg(v, 'user'); inp.value='';
    const t = addTyping();
    setTimeout(() => { t.remove(); addMsg(getReply(v), 'bot'); }, 900);
  }

  if (toggle && bubble) {
    toggle.addEventListener('click', () => {
      const open = bubble.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  }
  closeB?.addEventListener('click',  () => bubble?.classList.remove('open'));
  send?.addEventListener('click',    handleSend);
  inp?.addEventListener('keydown',   e => { if(e.key==='Enter') handleSend(); });
  document.querySelectorAll('.chat-sug').forEach(b => {
    b.addEventListener('click', () => {
      addMsg(b.textContent,'user');
      const t = addTyping();
      setTimeout(()=>{ t.remove(); addMsg(getReply(b.textContent),'bot'); }, 900);
    });
  });

  /* ── 11. FILTRE RÉALISATIONS ── */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('btn-primary'); b.classList.add('btn-secondary'); b.setAttribute('aria-selected','false');
      });
      this.classList.add('btn-primary'); this.classList.remove('btn-secondary'); this.setAttribute('aria-selected','true');
      const f = this.dataset.filter;
      document.querySelectorAll('.realization-card').forEach((card, i) => {
        const show = f==='all' || card.dataset.category===f;
        if (show) {
          card.style.display='';
          card.style.opacity='0'; card.style.transform='translateY(16px)';
          setTimeout(() => {
            card.style.transition='opacity .4s ease,transform .4s ease';
            card.style.opacity='1'; card.style.transform='none';
          }, i*45);
        } else {
          card.style.transition='opacity .25s ease'; card.style.opacity='0';
          setTimeout(() => { card.style.display='none'; }, 270);
        }
      });
    });
  });

  /* ── 12. PAGE TRANSITIONS ── */
  if (!noMotion) {
    document.querySelectorAll('a[href]').forEach(a => {
      const h = a.getAttribute('href');
      if (!h || h.startsWith('#') || h.startsWith('http') || h.startsWith('mailto') || h.startsWith('tel') || a.target==='_blank') return;
      a.addEventListener('click', e => {
        e.preventDefault();
        const dest = a.getAttribute('href');
        document.body.style.transition='opacity .18s ease';
        document.body.style.opacity='0';
        setTimeout(() => window.location.href=dest, 190);
      });
    });
  }

  /* ── 13. LIEN ACTIF NAV ── */
  const cur = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu > a').forEach(a => {
    const h = a.getAttribute('href');
    if (h && (h===cur || h===cur.replace('.html',''))) a.classList.add('active');
  });

});
