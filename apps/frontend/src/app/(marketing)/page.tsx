'use client';

import { useEffect, useState } from 'react';

type Language = 'en' | 'fr' | 'es' | 'de';

const copy = {
  en: {
    nav: ['Features', 'Platforms', 'How it works', 'Pricing'],
    login: 'Log in', signup: 'Get started',
    eyebrow: 'YOUR SOCIAL MEDIA, IN SYNC',
    titleA: 'Every channel.', titleB: 'One clear view.',
    intro: 'Plan, publish and understand your social media from one calm, powerful workspace. Less switching. More creating.',
    start: 'Get started for free', explore: 'Explore Buzzly',
    trusted: 'ONE WORKSPACE. 15 PLATFORMS.',
    platformsTitle: 'All your channels, working together.',
    platformsText: 'Bring your social presence into one organized place.',
    featureEyebrow: 'MADE FOR YOUR MOMENTUM',
    featureTitle: 'The busywork, handled.',
    featureText: 'Spend less time jumping between tabs and more time making work worth sharing.',
    features: [
      ['01', 'Plan ahead', 'See your publishing calendar at a glance and keep every channel on schedule.'],
      ['02', 'Publish with ease', 'Prepare your content once and coordinate your publishing workflow.'],
      ['03', 'Understand what works', 'Bring performance insights together to make clearer decisions.'],
    ],
    howEyebrow: 'A SIMPLER WORKFLOW', howTitle: 'From idea to published.',
    steps: [['Connect', 'Bring your social channels into one workspace.'], ['Create', 'Prepare your posts and organize your calendar.'], ['Publish', 'Keep your publishing workflow moving from one place.']],
    pricingEyebrow: 'SIMPLE BY DESIGN', pricingTitle: 'Room to grow, without the clutter.',
    pricingText: 'Explore plans built around the way you work. Choose the right fit as your needs evolve.',
    pricingCta: 'Explore plans',
    ctaTitle: 'Make room for better work.',
    ctaText: 'Bring your social media workflow together with Buzzly.',
    ctaButton: 'Create your account',
    footer: 'The all-in-one social suite.', legal: 'Built for people who create, share and grow.',
    terms: 'Terms', privacy: 'Privacy',
    language: 'Language',
  },
  fr: {
    nav: ['Fonctionnalités', 'Plateformes', 'Comment ça marche', 'Tarifs'],
    login: 'Connexion', signup: 'Commencer',
    eyebrow: 'VOS RÉSEAUX SOCIAUX, EN HARMONIE',
    titleA: 'Tous vos réseaux.', titleB: 'Une seule vue.',
    intro: 'Planifiez, publiez et comprenez vos réseaux sociaux depuis un espace de travail simple et puissant. Moins de changements d’onglet. Plus de création.',
    start: 'Commencer gratuitement', explore: 'Découvrir Buzzly',
    trusted: 'UN ESPACE. 15 PLATEFORMES.',
    platformsTitle: 'Tous vos canaux, réunis.',
    platformsText: 'Rassemblez votre présence sociale dans un espace organisé.',
    featureEyebrow: 'PENSÉ POUR VOTRE RYTHME',
    featureTitle: 'Le travail répétitif, simplifié.',
    featureText: 'Passez moins de temps à naviguer entre les onglets et plus de temps à créer.',
    features: [
      ['01', 'Anticipez', 'Visualisez votre calendrier de publication et gardez le rythme sur chaque canal.'],
      ['02', 'Publiez facilement', 'Préparez vos contenus et coordonnez votre processus de publication.'],
      ['03', 'Comprenez vos résultats', 'Rassemblez les indicateurs utiles pour prendre de meilleures décisions.'],
    ],
    howEyebrow: 'UN FLUX PLUS SIMPLE', howTitle: 'De l’idée à la publication.',
    steps: [['Connectez', 'Réunissez vos réseaux sociaux dans un seul espace.'], ['Créez', 'Préparez vos publications et organisez votre calendrier.'], ['Publiez', 'Pilotez votre processus de publication depuis un seul endroit.']],
    pricingEyebrow: 'LA SIMPLICITÉ AVANT TOUT', pricingTitle: 'De la place pour grandir, sans complexité.',
    pricingText: 'Découvrez des offres pensées pour votre façon de travailler et évoluez à votre rythme.',
    pricingCta: 'Découvrir les offres',
    ctaTitle: 'Faites place à de meilleures idées.',
    ctaText: 'Réunissez toute votre organisation sociale avec Buzzly.',
    ctaButton: 'Créer mon compte',
    footer: 'La suite sociale tout-en-un.', legal: 'Pour celles et ceux qui créent, partagent et évoluent.',
    terms: 'Conditions', privacy: 'Confidentialité',
    language: 'Langue',
  },
  es: {
    nav: ['Funciones', 'Plataformas', 'Cómo funciona', 'Precios'],
    login: 'Iniciar sesión', signup: 'Empezar',
    eyebrow: 'TUS REDES SOCIALES, EN SINTONÍA',
    titleA: 'Todos tus canales.', titleB: 'Una sola vista.',
    intro: 'Planifica, publica y comprende tus redes sociales desde un espacio de trabajo sencillo y potente.',
    start: 'Empieza gratis', explore: 'Descubrir Buzzly',
    trusted: 'UN ESPACIO. 15 PLATAFORMAS.',
    platformsTitle: 'Todos tus canales, conectados.',
    platformsText: 'Reúne tu presencia social en un solo lugar organizado.',
    featureEyebrow: 'DISEÑADO PARA AVANZAR',
    featureTitle: 'Menos tareas repetitivas.',
    featureText: 'Dedica menos tiempo a cambiar de pestaña y más tiempo a crear.',
    features: [['01', 'Planifica', 'Visualiza tu calendario y mantén cada canal organizado.'], ['02', 'Publica fácilmente', 'Prepara tu contenido y coordina tus publicaciones.'], ['03', 'Comprende tus resultados', 'Reúne información para tomar mejores decisiones.']],
    howEyebrow: 'UN FLUJO MÁS SIMPLE', howTitle: 'De la idea a la publicación.',
    steps: [['Conecta', 'Reúne tus redes sociales en un solo espacio.'], ['Crea', 'Prepara tus publicaciones y organiza tu calendario.'], ['Publica', 'Gestiona tu flujo de publicación desde un solo lugar.']],
    pricingEyebrow: 'SENCILLO POR DISEÑO', pricingTitle: 'Crece sin complicaciones.',
    pricingText: 'Descubre planes que se adaptan a tu forma de trabajar.',
    pricingCta: 'Ver planes', ctaTitle: 'Haz espacio para mejores ideas.',
    ctaText: 'Organiza tu flujo de trabajo social con Buzzly.', ctaButton: 'Crear cuenta',
    footer: 'La suite social todo en uno.', legal: 'Para quienes crean, comparten y crecen.',
    terms: 'Términos', privacy: 'Privacidad', language: 'Idioma',
  },
  de: {
    nav: ['Funktionen', 'Plattformen', 'So funktioniert’s', 'Preise'],
    login: 'Anmelden', signup: 'Loslegen',
    eyebrow: 'DEINE SOCIAL-MEDIA-KANÄLE IM EINKLANG',
    titleA: 'Alle Kanäle.', titleB: 'Ein klarer Überblick.',
    intro: 'Plane, veröffentliche und verstehe deine Social-Media-Aktivitäten an einem zentralen Ort.',
    start: 'Kostenlos starten', explore: 'Buzzly entdecken',
    trusted: 'EIN ARBEITSPLATZ. 15 PLATTFORMEN.',
    platformsTitle: 'Alle Kanäle an einem Ort.',
    platformsText: 'Organisiere deine Social-Media-Präsenz zentral.',
    featureEyebrow: 'FÜR DEINEN FLOW ENTWICKELT',
    featureTitle: 'Weniger Aufwand. Mehr Ideen.',
    featureText: 'Weniger zwischen Tabs wechseln und mehr Zeit fürs Erstellen haben.',
    features: [['01', 'Vorausplanen', 'Behalte deinen Veröffentlichungsplan im Blick.'], ['02', 'Einfach veröffentlichen', 'Bereite Inhalte vor und koordiniere deine Veröffentlichungen.'], ['03', 'Ergebnisse verstehen', 'Nutze gemeinsame Einblicke für bessere Entscheidungen.']],
    howEyebrow: 'EINFACHER ARBEITEN', howTitle: 'Von der Idee bis zum Post.',
    steps: [['Verbinden', 'Führe deine Kanäle an einem Ort zusammen.'], ['Erstellen', 'Bereite Beiträge vor und organisiere deinen Kalender.'], ['Veröffentlichen', 'Steuere deinen Veröffentlichungsprozess zentral.']],
    pricingEyebrow: 'KLAR UND EINFACH', pricingTitle: 'Wachsen ohne unnötige Komplexität.',
    pricingText: 'Finde den passenden Plan für deine Arbeitsweise.',
    pricingCta: 'Pläne ansehen', ctaTitle: 'Mehr Raum für gute Ideen.',
    ctaText: 'Organisiere deinen Social-Media-Workflow mit Buzzly.', ctaButton: 'Konto erstellen',
    footer: 'Die All-in-one-Social-Suite.', legal: 'Für Menschen, die gestalten, teilen und wachsen.',
    terms: 'Bedingungen', privacy: 'Datenschutz', language: 'Sprache',
  },
} as const;

const platforms = [
  ['Instagram', 'instagram', 'E4405F'], ['Facebook', 'facebook', '0866FF'],
  ['LinkedIn', 'linkedin', '0A66C2'], ['TikTok', 'tiktok', '111111'],
  ['YouTube', 'youtube', 'FF0033'], ['X', 'x', '111111'],
  ['Bluesky', 'bluesky', '0285FF'], ['Threads', 'threads', '111111'],
  ['Pinterest', 'pinterest', 'BD081C'], ['Google Business', 'googlebusinessprofile', '4285F4'],
  ['Reddit', 'reddit', 'FF4500'], ['Telegram', 'telegram', '26A5E4'],
  ['Discord', 'discord', '5865F2'], ['WordPress', 'wordpress', '21759B'],
  ['Medium', 'medium', '111111'],
];

export default function MarketingHome() {
  const [language, setLanguage] = useState<Language>('en');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('buzzly-language') as Language | null;
    if (saved && saved in copy) {
      setLanguage(saved);
      document.documentElement.lang = saved;
      return;
    }
    const preferences = navigator.languages?.length
      ? navigator.languages
      : [navigator.language || 'en'];
    const detected =
      preferences
        .map((preference) => preference.slice(0, 2).toLowerCase())
        .find((preference): preference is Language => preference in copy) ||
      'en';
    setLanguage(detected);
    document.documentElement.lang = detected;
  }, []);

  const t = copy[language];
  const changeLanguage = (next: Language) => {
    setLanguage(next);
    document.documentElement.lang = next;
    window.localStorage.setItem('buzzly-language', next);
    setMenuOpen(false);
  };

  return (
    <main className="buzzly-page" lang={language}>
      <header className="bz-header">
        <a className="bz-brand" href="/" aria-label="Buzzly home"><img src="/buzzly-logo.png" alt="Buzzly" /></a>
        <nav className="bz-nav" aria-label="Main navigation">
          <a href="#features">{t.nav[0]}</a><a href="#platforms">{t.nav[1]}</a><a href="#how">{t.nav[2]}</a><a href="#pricing">{t.nav[3]}</a>
        </nav>
        <div className="bz-actions">
          <div className="bz-language">
            <button className="bz-language-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>◎ {language.toUpperCase()}⌄</button>
            {menuOpen && <div className="bz-language-menu">{(['en','fr','es','de'] as Language[]).map((item) => <button key={item} onClick={() => changeLanguage(item)}>{({en:'English',fr:'Français',es:'Español',de:'Deutsch'})[item]}</button>)}</div>}
          </div>
          <a className="bz-login" href="/auth/login">{t.login}</a>
          <a className="bz-button bz-button-small" href="/auth">{t.signup}<span>↗</span></a>
        </div>
        <button className="bz-mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle language and menu">☰</button>
      </header>

      <section className="bz-hero">
        <div className="bz-hero-copy">
          <div className="bz-eyebrow"><span className="bz-pulse" />{t.eyebrow}</div>
          <h1>{t.titleA}<br /><span>{t.titleB}</span></h1>
          <p>{t.intro}</p>
          <div className="bz-hero-actions"><a className="bz-button" href="/auth">{t.start}<span>↗</span></a><a className="bz-text-link" href="#features">{t.explore} <span>↓</span></a></div>
          <div className="bz-proof"><div className="bz-proof-avatars"><i>B</i><i>✳</i><i>●</i></div><span>{t.trusted}</span></div>
        </div>
        <div className="bz-visual" aria-label="Buzzly social media workspace preview">
          <div className="bz-orbit bz-orbit-one" /><div className="bz-orbit bz-orbit-two" />
          <div className="bz-dashboard">
            <div className="bz-dash-top"><div className="bz-dash-brand"><img src="/buzzly-logo.png" alt="" /> <b>Buzzly</b></div><span className="bz-live"><i /> WORKSPACE</span></div>
            <div className="bz-dash-heading"><div><small>YOUR OVERVIEW</small><h3>Good morning 👋</h3><p>Your social presence, at a glance.</p></div><span className="bz-date">This week⌄</span></div>
            <div className="bz-stats"><div><small>CHANNELS</small><strong>15</strong><em>Connected spaces</em></div><div><small>PLANNED POSTS</small><strong>24</strong><em>Ready to go</em></div><div><small>WORKFLOW</small><strong>↗</strong><em>All in one place</em></div></div>
            <div className="bz-calendar"><div className="bz-calendar-head"><b>Publishing calendar</b><span>View calendar ↗</span></div><div className="bz-week">{['MON','TUE','WED','THU','FRI'].map((day,i)=><div key={day}><small>{day}</small><b>{12+i}</b><i className={i===2?'bz-day-active':''} /></div>)}</div><div className="bz-post-row"><span className="bz-post-icon">◎</span><div><b>New product story</b><small>Instagram · 10:30 AM</small></div><span className="bz-scheduled">Scheduled</span></div><div className="bz-post-row"><span className="bz-post-icon bz-blue">in</span><div><b>Weekly update</b><small>LinkedIn · 2:00 PM</small></div><span className="bz-scheduled">Scheduled</span></div></div>
          </div>
          <div className="bz-float bz-float-top"><span>✦</span><div><b>One workspace</b><small>Everything in sync</small></div></div>
          <div className="bz-float bz-float-bottom"><span>↗</span><div><b>Stay organized</b><small>Your next post is ready</small></div></div>
        </div>
      </section>

      <section className="bz-platform-section" id="platforms">
        <div className="bz-section-kicker">{t.trusted}</div><h2>{t.platformsTitle}</h2><p>{t.platformsText}</p>
        <div className="bz-platform-grid">{platforms.map(([name,slug,color])=><div className="bz-platform" key={slug}><span className="bz-platform-icon"><img src={'https://cdn.simpleicons.org/'+slug+'/'+color} alt="" loading="lazy" /></span><b>{name}</b></div>)}</div>
      </section>

      <section className="bz-features" id="features">
        <div className="bz-section-intro"><div className="bz-section-kicker">{t.featureEyebrow}</div><h2>{t.featureTitle}</h2><p>{t.featureText}</p></div>
        <div className="bz-feature-grid">{t.features.map(([number,title,description],i)=><article className="bz-feature-card" key={number}><div className="bz-feature-top"><span>{number}</span><b>{['◷','✧','↗'][i]}</b></div><h3>{title}</h3><p>{description}</p><div className="bz-feature-line" /></article>)}</div>
      </section>

      <section className="bz-how" id="how"><div className="bz-section-kicker">{t.howEyebrow}</div><h2>{t.howTitle}</h2><div className="bz-steps">{t.steps.map(([title,description],i)=><div className="bz-step" key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{description}</p></div>{i<2&&<b>→</b>}</div>)}</div></section>

      <section className="bz-pricing" id="pricing"><div><div className="bz-section-kicker">{t.pricingEyebrow}</div><h2>{t.pricingTitle}</h2><p>{t.pricingText}</p></div><a className="bz-button" href="/auth">{t.pricingCta}<span>↗</span></a></section>

      <section className="bz-cta"><div className="bz-cta-glow" /><div className="bz-section-kicker">BUZZLY</div><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p><a className="bz-button bz-button-light" href="/auth">{t.ctaButton}<span>↗</span></a></section>

      <footer className="bz-footer"><div className="bz-footer-main"><div><a className="bz-brand bz-footer-brand" href="/"><img src="/buzzly-logo.png" alt="Buzzly" /></a><p>{t.footer}</p></div><div className="bz-footer-links"><a href="/auth">{t.signup}</a><a href="/auth/login">{t.login}</a><a href="/terms">{t.terms}</a><a href="/privacy">{t.privacy}</a></div></div><div className="bz-footer-bottom"><span>© {new Date().getFullYear()} Buzzly</span><span>{t.legal}</span><span>{t.language}: {language.toUpperCase()}</span></div></footer>

      <style jsx global>{`
        .buzzly-page{--ink:#101828;--muted:#667085;--blue:#2864f0;--line:#e8edf5;--pale:#f5f8ff;color:var(--ink);background:#fff;font-family:Arial,Helvetica,sans-serif;overflow:hidden}
        .buzzly-page *{box-sizing:border-box}.buzzly-page a{text-decoration:none;color:inherit}.bz-header{height:82px;max-width:1240px;margin:auto;padding:0 32px;display:flex;align-items:center;justify-content:space-between;position:relative;z-index:10}
        .bz-brand{display:flex;align-items:center;width:142px;height:54px}.bz-brand img{width:100%;height:100%;object-fit:contain;object-position:left center}.bz-nav,.bz-actions{display:flex;align-items:center;gap:30px}.bz-nav a,.bz-login{font-size:13px;color:#536078;font-weight:600;transition:color .2s}.bz-nav a:hover,.bz-login:hover{color:var(--blue)}
        .bz-actions{gap:20px}.bz-button{display:inline-flex;align-items:center;justify-content:center;gap:18px;background:var(--blue);color:#fff!important;border-radius:9px;padding:16px 21px;font-size:13px;font-weight:700;box-shadow:0 8px 20px #2864f026;transition:transform .2s,box-shadow .2s}.bz-button:hover{transform:translateY(-2px);box-shadow:0 12px 24px #2864f03a}.bz-button span{font-size:17px}.bz-button-small{padding:12px 16px}.bz-language{position:relative}.bz-language-button{border:0;background:transparent;color:#536078;font-weight:700;font-size:12px;padding:8px;cursor:pointer}.bz-language-menu{position:absolute;right:0;top:38px;background:white;border:1px solid var(--line);border-radius:12px;padding:6px;box-shadow:0 12px 32px #172b4d18;min-width:130px}.bz-language-menu button{display:block;width:100%;text-align:left;padding:10px;border:0;background:white;border-radius:7px;font-size:12px;cursor:pointer}.bz-language-menu button:hover{background:var(--pale)}.bz-mobile-menu{display:none}
        .bz-hero{max-width:1240px;margin:0 auto;padding:86px 32px 100px;display:grid;grid-template-columns:1fr 1.08fr;align-items:center;gap:54px;min-height:620px}.bz-eyebrow,.bz-section-kicker{font-size:10px;letter-spacing:2px;font-weight:800;color:var(--blue)}.bz-eyebrow{display:flex;align-items:center;gap:10px}.bz-pulse{width:7px;height:7px;border-radius:50%;background:#37c99a;box-shadow:0 0 0 5px #37c99a20}
        .bz-hero h1{font-size:clamp(48px,5.5vw,72px);line-height:1.04;letter-spacing:-3.8px;margin:25px 0 22px;font-weight:800}.bz-hero h1 span{color:var(--blue)}.bz-hero-copy>p{max-width:460px;font-size:16px;line-height:1.8;color:var(--muted);margin:0}.bz-hero-actions{display:flex;align-items:center;gap:25px;margin-top:32px}.bz-text-link{font-size:13px;font-weight:700;color:#344054}.bz-text-link span{color:var(--blue);margin-left:6px}.bz-proof{display:flex;align-items:center;gap:13px;margin-top:48px;font-size:9px;font-weight:800;letter-spacing:1.5px;color:#7b879a}.bz-proof-avatars{display:flex}.bz-proof-avatars i{width:27px;height:27px;border-radius:50%;border:2px solid white;background:#e7edff;color:#2864f0;display:grid;place-items:center;font-style:normal;font-size:10px;margin-left:-5px}.bz-proof-avatars i:first-child{margin-left:0;background:#2864f0;color:white}
        .bz-visual{position:relative;min-height:440px;display:grid;place-items:center}.bz-orbit{position:absolute;border:1px solid #e6edff;border-radius:50%;width:500px;height:500px;max-width:100%;}.bz-orbit-two{width:420px;height:420px;border-style:dashed;opacity:.8}.bz-dashboard{position:relative;z-index:2;width:min(100%,500px);background:white;border:1px solid #e8edf5;border-radius:17px;padding:22px;box-shadow:0 30px 80px #253b661c,0 4px 14px #253b660b;transform:rotate(-2deg)}.bz-dash-top,.bz-dash-brand,.bz-dash-heading,.bz-stats,.bz-calendar-head,.bz-post-row{display:flex;align-items:center;justify-content:space-between}.bz-dash-brand{justify-content:flex-start;gap:7px;font-size:12px}.bz-dash-brand img{width:29px;height:29px;object-fit:contain}.bz-live{font-size:8px;letter-spacing:1px;color:#728097;font-weight:800}.bz-live i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#2dc995;margin-right:6px}.bz-dash-heading{align-items:flex-end;margin:25px 0 17px}.bz-dash-heading small,.bz-stats small{font-size:8px;letter-spacing:1px;color:#8894a8;font-weight:800}.bz-dash-heading h3{font-size:18px;margin:7px 0 3px}.bz-dash-heading p{font-size:10px;color:#8490a3;margin:0}.bz-date{font-size:9px;padding:8px 10px;border:1px solid var(--line);border-radius:7px;color:#667085}.bz-stats{gap:9px}.bz-stats>div{flex:1;background:#f7f9fd;border:1px solid #eef1f7;border-radius:9px;padding:12px}.bz-stats strong{display:block;font-size:23px;margin:8px 0 2px}.bz-stats em{font-size:8px;color:#929caf;font-style:normal}.bz-calendar{margin-top:17px;border:1px solid #edf0f5;border-radius:10px;padding:13px}.bz-calendar-head{font-size:10px}.bz-calendar-head span{color:var(--blue);font-size:9px}.bz-week{display:grid;grid-template-columns:repeat(5,1fr);margin:15px 0;border-bottom:1px solid #eef1f5;padding-bottom:12px}.bz-week>div{display:flex;align-items:center;flex-direction:column;gap:5px}.bz-week small{font-size:7px;color:#98a2b3}.bz-week b{font-size:10px}.bz-week i{width:4px;height:4px;border-radius:50%;background:#d8dfeb}.bz-week .bz-day-active{background:var(--blue);width:5px;height:5px}.bz-post-row{justify-content:flex-start;gap:9px;padding:7px 0}.bz-post-icon{width:25px;height:25px;border-radius:7px;background:#fff0f4;color:#e4405f;display:grid;place-items:center;font-size:12px}.bz-post-icon.bz-blue{background:#e9f2ff;color:#0a66c2;font-weight:800}.bz-post-row>div{flex:1}.bz-post-row b,.bz-post-row small{display:block;font-size:9px}.bz-post-row small{font-size:8px;color:#98a2b3;margin-top:3px}.bz-scheduled{font-size:8px;color:#1a9c70;background:#eafaf4;padding:5px 7px;border-radius:5px}.bz-float{position:absolute;z-index:3;display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #edf0f6;padding:11px 14px;border-radius:11px;box-shadow:0 12px 35px #243b6417}.bz-float>span{width:29px;height:29px;border-radius:8px;background:#edf3ff;color:var(--blue);display:grid;place-items:center}.bz-float b,.bz-float small{display:block;font-size:9px}.bz-float small{font-size:8px;color:#929caf;margin-top:3px}.bz-float-top{top:34px;right:-2px}.bz-float-bottom{bottom:24px;left:-18px}
        .bz-platform-section{text-align:center;background:#f8faff;padding:76px 32px 84px;border-top:1px solid #f0f3fa;border-bottom:1px solid #f0f3fa}.bz-platform-section h2,.bz-section-intro h2,.bz-how h2,.bz-pricing h2,.bz-cta h2{font-size:clamp(30px,3.6vw,43px);letter-spacing:-1.8px;line-height:1.15;margin:15px 0 12px}.bz-platform-section>p,.bz-section-intro>p,.bz-pricing p,.bz-cta>p{font-size:14px;color:var(--muted);line-height:1.7;margin:0}.bz-platform-grid{max-width:1050px;margin:38px auto 0;display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.bz-platform{display:flex;align-items:center;justify-content:center;gap:10px;background:#fff;border:1px solid #edf0f6;border-radius:10px;padding:15px 9px;transition:transform .2s,border-color .2s}.bz-platform:hover{transform:translateY(-3px);border-color:#cbd9ff}.bz-platform-icon{width:24px;height:24px;display:grid;place-items:center}.bz-platform-icon img{width:21px;height:21px;object-fit:contain}.bz-platform b{font-size:11px;color:#344054}
        .bz-features{max-width:1160px;margin:auto;padding:100px 32px}.bz-section-intro{text-align:center;max-width:600px;margin:0 auto 42px}.bz-feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:17px}.bz-feature-card{position:relative;border:1px solid var(--line);border-radius:13px;padding:25px;min-height:220px;overflow:hidden}.bz-feature-top{display:flex;align-items:center;justify-content:space-between;color:#9ba7bb;font-size:10px}.bz-feature-top b{width:35px;height:35px;border-radius:10px;background:#eef3ff;color:var(--blue);display:grid;place-items:center;font-size:17px}.bz-feature-card h3{font-size:18px;margin:25px 0 9px}.bz-feature-card p{font-size:12px;line-height:1.7;color:var(--muted);max-width:270px}.bz-feature-line{position:absolute;bottom:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,var(--blue),#7ba3ff,transparent)}
        .bz-how{background:#f8faff;text-align:center;padding:86px 32px}.bz-steps{max-width:950px;margin:48px auto 0;display:grid;grid-template-columns:repeat(3,1fr);gap:20px;text-align:left}.bz-step{display:flex;gap:15px;align-items:flex-start;position:relative}.bz-step>span{font-size:11px;color:var(--blue);font-weight:800;background:#eaf0ff;border-radius:8px;padding:9px}.bz-step h3{font-size:16px;margin:3px 0 8px}.bz-step p{font-size:11px;color:var(--muted);line-height:1.7;margin:0;max-width:210px}.bz-step>b{position:absolute;right:4px;top:8px;color:#aab8d1;font-size:19px}
        .bz-pricing{max-width:1100px;margin:0 auto;padding:75px 32px;display:flex;align-items:center;justify-content:space-between;gap:30px}.bz-pricing>div{max-width:630px}.bz-pricing h2{font-size:34px}.bz-pricing p{max-width:530px}
        .bz-cta{position:relative;overflow:hidden;background:#102b63;color:#fff;text-align:center;padding:80px 24px;border-radius:18px;max-width:1160px;margin:0 auto 75px}.bz-cta .bz-section-kicker{color:#a9c2ff}.bz-cta h2{position:relative;font-size:clamp(32px,4vw,45px);margin:17px 0 12px}.bz-cta>p{position:relative;color:#c3d2ee}.bz-button-light{position:relative;background:#fff;color:#17418f!important;margin-top:25px;box-shadow:none}.bz-cta-glow{position:absolute;width:450px;height:300px;border-radius:50%;background:#2864f0;filter:blur(110px);opacity:.55;left:50%;top:50%;transform:translate(-50%,-50%)}
        .bz-footer{max-width:1160px;margin:auto;padding:0 32px 25px}.bz-footer-main{display:flex;align-items:center;justify-content:space-between;padding:20px 0 30px;border-bottom:1px solid var(--line)}.bz-footer-brand{width:115px;height:43px}.bz-footer-main p{font-size:11px;color:var(--muted);margin:2px 0}.bz-footer-links{display:flex;gap:22px}.bz-footer-links a{font-size:11px;color:#667085}.bz-footer-bottom{display:flex;justify-content:space-between;padding-top:18px;color:#98a2b3;font-size:9px}
        @media(max-width:900px){.bz-nav{gap:15px}.bz-nav a{font-size:11px}.bz-hero{gap:20px;padding-top:60px}.bz-hero h1{font-size:54px}.bz-float-top{right:-5px}.bz-float-bottom{left:-5px}.bz-platform-grid{grid-template-columns:repeat(3,1fr)}}
        @media(max-width:680px){.bz-header{height:70px;padding:0 18px}.bz-brand{width:112px;height:45px}.bz-nav{display:none}.bz-actions{gap:10px}.bz-actions .bz-login{display:none}.bz-button-small{padding:10px 12px;font-size:11px}.bz-language-button{font-size:10px}.bz-mobile-menu{display:none}.bz-hero{display:flex;flex-direction:column;align-items:stretch;padding:58px 22px 65px;gap:15px}.bz-hero h1{font-size:49px;letter-spacing:-2.8px;margin:20px 0 16px}.bz-hero-copy>p{font-size:14px}.bz-hero-actions{gap:16px;flex-wrap:wrap}.bz-proof{margin-top:32px}.bz-visual{min-height:350px;margin-top:10px}.bz-dashboard{padding:14px;width:100%;transform:rotate(-1deg)}.bz-dash-heading h3{font-size:15px}.bz-stats>div{padding:8px}.bz-stats strong{font-size:18px}.bz-orbit{width:350px;height:350px}.bz-orbit-two{width:300px;height:300px}.bz-float{padding:8px 10px}.bz-float-top{top:0;right:0}.bz-float-bottom{bottom:0;left:0}.bz-platform-section{padding:62px 18px}.bz-platform-section h2,.bz-section-intro h2,.bz-how h2,.bz-pricing h2,.bz-cta h2{font-size:31px}.bz-platform-grid{grid-template-columns:repeat(2,1fr);gap:8px;margin-top:28px}.bz-platform{padding:12px 7px;justify-content:flex-start}.bz-platform b{font-size:10px}.bz-features{padding:70px 20px}.bz-feature-grid{grid-template-columns:1fr;gap:11px}.bz-feature-card{min-height:180px}.bz-how{padding:68px 22px}.bz-steps{grid-template-columns:1fr;gap:25px;margin-top:35px}.bz-step>b{display:none}.bz-pricing{padding:65px 22px;align-items:flex-start;flex-direction:column}.bz-pricing h2{font-size:31px}.bz-cta{margin:0 14px 55px;padding:65px 20px;border-radius:14px}.bz-footer{padding:0 20px 22px}.bz-footer-main{align-items:flex-start;gap:20px;flex-direction:column}.bz-footer-links{flex-wrap:wrap;gap:14px}.bz-footer-bottom{gap:10px;flex-wrap:wrap;line-height:1.5}.bz-footer-bottom span:nth-child(2){order:3;width:100%}}
        @media(prefers-reduced-motion:reduce){.buzzly-page *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
      `}</style>
    </main>
  );
}
