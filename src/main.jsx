import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const asset = (name) => `/assets/${name}`;
const site = 'https://www.britishgas.co.uk';

const services = [
  { title: 'Gas & electricity', text: 'Get our best energy deals', button: 'Compare tariff', icon: 'energy.svg', href: '/energy.html' },
  { title: 'Boiler service', text: 'Prevent breakdowns and check your boiler’s safe', button: 'Book a service', icon: 'boiler.svg', href: '/boilers/boiler-service.html' },
  { title: 'Boiler cover', text: 'Relax with unlimited repairs by our engineers', button: 'Get covered', icon: 'protect.svg', href: '/home-services/boiler-and-heating-cover.html' },
  { title: 'Home repairs', text: 'Relax with unlimited repairs by our engineers', button: 'Book a repair', icon: 'spanner.svg', href: '/home-services/repairs.html' },
];

const benefits = [
  { title: 'Moved home recently?', text: 'Let us know in minutes and we’ll take care of the rest.', button: 'Tell us you moved', image: 'moving.png', href: '/moving-home.html' },
  { title: 'Landlord essentials', text: 'Get your gas safety certificate, boiler cover, electrical report and more.', button: 'Learn more', image: 'landlord.webp', href: '/landlords.html' },
  { title: 'EV charging made cheaper', text: 'Drive 9,000 miles for just £195 with an EV tariff and Power+ mode².', button: 'Learn more', image: 'ev-charging.webp', href: '/electric-vehicles.html' },
];

const footerGroups = {
  Information: ['Energy terms & conditions', 'Website terms & conditions', 'Privacy policy', 'Conformity', 'Legal information', 'Access for all', 'Modern slavery transparency statement', 'Carbon reduction plan'],
  Support: ['Emergencies', 'Contact us', 'Complaints', 'Responsible disclosure', 'Priority Service Register'],
  'The Company': ['About us', 'Our performance', 'Careers', 'British Gas Business', 'Hive Active Heating', 'Centrica PLC', 'The Source Blog', 'Meet the Things'],
};

function LinkButton({ children, href, primary = false, ...props }) {
  return <a className={`button ${primary ? 'button--primary' : 'button--secondary'}`} href={href} {...props}>{children}</a>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <div className="topbar"><div className="container topbar-inner"><div><a href={`${site}/offers.html`}>Offers</a><a href="https://www.britishgas.co.uk/business/">Business</a><a href={`${site}/landlords.html`}>Landlord</a><a href={`${site}/accessibility.html`}>Accessibility toolbar</a></div><span className="lights-on"><img src={asset('lights-on.svg')} alt="" />Lights on</span></div></div>
    <header className="header"><div className="container nav">
      <a href="/" aria-label="British Gas home"><picture className="logo"><source media="(max-width:767px)" srcSet={asset('logo-icon.svg')} /><img src={asset('logo.svg')} alt="British Gas" /></picture></a>
      <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        {['Energy', 'Products', 'Servicing', 'Repairs', 'Cover', 'Help'].map((item) => <a key={item} href={`${site}/${item.toLowerCase()}.html`}>{item}</a>)}
        <div className="mobile-nav-actions"><a href={`${site}/search.html`}>Search</a><LinkButton href={`${site}/identity/`} primary>Login</LinkButton></div>
      </nav>
      <div className="nav-actions"><a className="search-link" href={`${site}/search.html`} aria-label="Search">⌕</a><LinkButton href={`${site}/identity/`} primary>Login</LinkButton><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? '×' : '☰'}</button></div>
    </div></header>
  </>;
}

function Hero() {
  const [postcode, setPostcode] = useState('');
  const submit = (event) => {
    event.preventDefault();
    window.location.href = `${site}/energy.html?postcode=${encodeURIComponent(postcode.trim())}`;
  };
  return <section className="hero container">
    <div className="hero-copy"><h1>Fix your energy tariff<br className="desktop-break" /> and save £300</h1>
      <p>Energy prices are rising by 26% in January. Switch to Fix &amp; Fall and save £300 against the new price cap. Fix for two years, and if prices fall, yours will too<sup>1</sup>.</p>
      <form className="quote-form" onSubmit={submit}><label className="sr-only" htmlFor="postcode">Postcode</label><input id="postcode" placeholder="Postcode" autoComplete="postal-code" value={postcode} onChange={(e) => setPostcode(e.target.value)} required /><button className="button button--primary" type="submit">Get a quote</button></form>
    </div>
    <div className="hero-image"><img src={asset('hero.png')} alt="" /></div>
  </section>;
}

function Services() {
  const track = useRef(null);
  const [positions, setPositions] = useState([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const container = track.current;
    const updatePositions = () => {
      const left = container.getBoundingClientRect().left + parseFloat(getComputedStyle(container).paddingLeft);
      const maxScroll = container.scrollWidth - container.clientWidth;
      const stops = Array.from(container.children, (card) => Math.min(maxScroll, Math.max(0, Math.round(container.scrollLeft + card.getBoundingClientRect().left - left))));
      const next = [...new Set(stops)];
      setPositions(next);
      setActive(next.reduce((closest, position, index) => Math.abs(position - container.scrollLeft) < Math.abs(next[closest] - container.scrollLeft) ? index : closest, 0));
    };
    const observer = new ResizeObserver(updatePositions);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  const select = (index) => track.current.scrollTo({
    left: positions[index],
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
  return <section className="services container" aria-label="Explore our services" aria-roledescription="carousel"><div className="service-track" id="service-track" ref={track} tabIndex={positions.length > 1 ? 0 : undefined} aria-label="Service cards" onScroll={() => {
    setActive(positions.reduce((closest, position, index) => Math.abs(position - track.current.scrollLeft) < Math.abs(positions[closest] - track.current.scrollLeft) ? index : closest, 0));
  }} onKeyDown={(event) => {
    if (event.target !== event.currentTarget || positions.length < 2) return;
    const index = { ArrowLeft: Math.max(0, active - 1), ArrowRight: Math.min(positions.length - 1, active + 1), Home: 0, End: positions.length - 1 }[event.key];
    if (index !== undefined) { event.preventDefault(); select(index); }
  }}>
    {services.map((service) => <article className="service-card" key={service.title}><div><img src={asset(service.icon)} alt="" /><h2>{service.title}</h2><p>{service.text}</p></div><LinkButton href={`${site}${service.href}`}>{service.button}</LinkButton></article>)}
  </div>{positions.length > 1 && <div className="service-controls">
    {positions.map((position, index) => <button type="button" className="service-dot" key={position} aria-label={`Show services position ${index + 1}`} aria-pressed={index === active} aria-controls="service-track" onClick={() => select(index)} />)}
    <span className="sr-only" aria-live="polite">Services position {active + 1} of {positions.length}</span>
  </div>}</section>;
}

function Trust() {
  return <section className="trust container"><div className="trust-copy"><img src={asset('which.png')} alt="Which? Trusted Trader" /><h2><span>Which?</span> rated boiler experts. Trusted by you</h2><p>Our engineers don't just meet our standards - they meet Which? standards. Every boiler installation is rigorously assessed for safety and quality.</p><LinkButton href={`${site}/boilers.html`}>Explore new boilers</LinkButton></div><img className="trust-image" src={asset('engineer.png')} alt="A British Gas engineer greeting a customer at home" /></section>;
}

function Stats() {
  return <section className="stats"><div className="container"><h2>Why British Gas?</h2><div className="stats-grid">{[['9M', '+', 'Customers'], ['200', '+', 'Years of service'], ['£140', 'm', 'Customer support fund'], ['4.2', '★', 'Trusted engineers']].map(([value, symbol, label]) => <div key={label}><strong>{value}<span>{symbol}</span></strong><p>{label}</p></div>)}</div></div></section>;
}

function Campaign() {
  const [active, setActive] = useState(0);
  const track = useRef(null);
  const campaigns = [
    { title: 'Tell your friends. Get rewarded.', text: "Get a gift voucher worth £100 for every friend that switches their energy or buys a new boiler from us. It's a total win-win!", button: 'Learn more', href: `${site}/refer-a-friend.html`, image: 'friends.png' },
    { title: 'Our members have saved over £2 million since 2025', text: 'Join British Gas Membership now to unlock bigger discounts, exclusive prize draws, unmissable giveaways and more. It only takes a minute to sign up – and it’s free!', button: 'Become a member', href: 'https://www2.bgo.bgdigitaltest.co.uk/membership.html', image: 'membership-savings.png' },
    { title: 'Drive further for less with a home EV charger', text: "Get one from our friends at Hive and we'll install it for you. They're packed with smarts to help you save on every drive.", button: 'Get your EV charger', href: 'https://www2.bgo.bgdigitaltest.co.uk/electrical/ev-charging.html', image: 'ev-charger.png' },
  ];
  const select = (index) => {
    const container = track.current;
    const card = container?.children[index];
    if (!container || !card) return;
    container.scrollTo({
      left: container.scrollLeft + card.getBoundingClientRect().left - container.getBoundingClientRect().left - parseFloat(getComputedStyle(container).paddingLeft),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };
  const syncActive = () => {
    const container = track.current;
    const cards = Array.from(container.children);
    const left = container.getBoundingClientRect().left + parseFloat(getComputedStyle(container).paddingLeft);
    setActive(cards.reduce((closest, card, index) => Math.abs(card.getBoundingClientRect().left - left) < Math.abs(cards[closest].getBoundingClientRect().left - left) ? index : closest, 0));
  };
  return <section className="campaign-wrap container" aria-label="Latest offers" aria-roledescription="carousel">
    <div className="campaign-track" id="campaign-track" ref={track} onScroll={syncActive} tabIndex={0} aria-label="Campaign banners" onKeyDown={(event) => {
      if (event.target !== event.currentTarget) return;
      const index = { ArrowLeft: Math.max(0, active - 1), ArrowRight: Math.min(campaigns.length - 1, active + 1), Home: 0, End: campaigns.length - 1 }[event.key];
      if (index !== undefined) { event.preventDefault(); select(index); }
    }}>
      {campaigns.map((campaign, index) => <article className="campaign" key={campaign.title} aria-roledescription="slide" aria-label={`${index + 1} of ${campaigns.length}: ${campaign.title}`}><div><h2>{campaign.title}</h2><p>{campaign.text}</p><LinkButton href={campaign.href}>{campaign.button}</LinkButton></div><img className={index > 0 ? 'campaign-image--compact' : undefined} src={asset(campaign.image)} alt="" /></article>)}
    </div>
    <div className="campaign-controls">
      {campaigns.map((campaign, index) => <button type="button" className="campaign-dot" key={campaign.title} aria-label={`Show campaign ${index + 1}`} aria-pressed={active === index} aria-controls="campaign-track" onClick={() => select(index)} />)}
      <span className="sr-only" aria-live="polite">Campaign {active + 1} of {campaigns.length}</span>
    </div>
  </section>;
}

function Products() {
  const products = [
    { title: 'Hive Thermostat', text: 'As a British Gas energy customer, you can enjoy up to 15% off Hive’s smart eco-tech.', image: 'heat-pump.png' },
    { title: 'Hive Thermostat', text: 'As a British Gas energy customer, you can enjoy up to 15% off Hive’s smart eco-tech.', image: 'thermostat.png', warm: true },
    { title: 'Solar panels and batteries', text: 'Generate, store and sell your own renewable energy with solar panels, a home battery and our Smart Export Guarantee tariff.', image: 'solar.png', wide: true },
  ];
  return <section className="products-section"><div className="container"><h2>We'll help you go greener too</h2><div className="products-grid">{products.map((product) => <article className={`product-card ${product.warm ? 'product-card--warm' : ''} ${product.wide ? 'product-card--wide' : ''}`} key={product.image}><div><h3>{product.title}</h3><p>{product.text}</p><LinkButton href={product.wide ? `${site}/solar-panels.html` : 'https://www.hivehome.com/'}>Learn more</LinkButton></div><img src={asset(product.image)} alt="" /></article>)}</div></div></section>;
}

function Benefits() {
  const [active, setActive] = useState(0);
  const track = useRef(null);
  const selectCard = (index) => {
    setActive(index);
    const container = track.current;
    const card = container?.children[index];
    if (container && card) container.scrollTo({ left: container.scrollLeft + card.getBoundingClientRect().left - container.getBoundingClientRect().left - parseFloat(getComputedStyle(container).paddingLeft), behavior: 'instant' });
  };
  const syncActiveCard = () => {
    if (!track.current || window.innerWidth >= 768) return;
    const trackLeft = track.current.getBoundingClientRect().left + parseFloat(getComputedStyle(track.current).paddingLeft);
    const cards = Array.from(track.current.children);
    const closest = cards.reduce((best, card, index) => Math.abs(card.getBoundingClientRect().left - trackLeft) < Math.abs(cards[best].getBoundingClientRect().left - trackLeft) ? index : best, 0);
    setActive(closest);
  };
  return <section className="benefits container" aria-label="More from British Gas"><div className="benefit-track" ref={track} onScroll={syncActiveCard}>
    {benefits.map((benefit, index) => <article key={benefit.title} className={`benefit-card ${active === index ? 'is-active' : ''}`} onMouseEnter={() => { if (window.innerWidth >= 768) setActive(index); }} onFocus={() => setActive(index)}>
      <div className="benefit-copy"><h2>{benefit.title}</h2><p>{benefit.text}</p><LinkButton href={`${site}${benefit.href}`}>{benefit.button}</LinkButton></div>
      {benefit.image && <img className="benefit-image" src={asset(benefit.image)} alt="" />}
    </article>)}
  </div><div className="benefit-dots" aria-label="Choose a card">{benefits.map((benefit, index) => <button key={benefit.title} className={index === active ? 'active' : ''} aria-label={`Show ${benefit.title}`} aria-pressed={index === active} onClick={() => selectCard(index)} />)}</div></section>;
}

function Reviews() {
  return <div className="reviews-wrap"><section className="reviews"><div className="container"><div className="trustpilot">GREAT <span>★ ★ ★ ★ ★</span> 198K <b>★</b> Trustpilot</div><h2>What our customers say</h2><div className="review-grid">{Array.from({ length: 5 }, (_, i) => <article key={i}><div className="stars">★ ★ ★ ★ ★</div><h3>Engineer was friendly an...</h3><p>Engineer was friendly and professional. Explained the problem and how he had...</p><p><strong>Karyn</strong>, 3 days ago</p></article>)}</div><p className="review-caption">Rated <strong>4.2 / 5</strong> based on <u>239,067 reviews</u>. Showing our latest reviews.<br /><b>★</b> Trustpilot</p><img className="things-image" src={asset('things.png')} alt="" /></div></section></div>;
}

function Footer() {
  return <footer className="footer"><div className="container">
    <section className="footnotes"><h2>Additional information</h2><p><span>1</span> Based on Ofgem's medium annual gas and electricity consumption figures on our Fix and Fall tariff compared to the Ofgem January 2027 price cap. Actual savings or costs will vary depending on individual energy usage.</p><p><span>2</span> Off-peak Power+ charging on BG EV Power tariff with 3.3 miles per kWh efficiency.</p></section>
    <section className="awards"><h2>Awards &amp; recommendations</h2><div><img src={asset('which-footer.png')} alt="Which? Trusted Trader" /><img src={asset('awards.png')} alt="Uswitch Energy Awards Best Overall Improvement winner 2024 and 2025" /></div></section>
    <div className="footer-promo"><div><h3>Follow us on social media</h3><div className="social-links"><a href="https://www.facebook.com/britishgas">Facebook</a><a href="https://www.instagram.com/britishgas/">Instagram</a><a href="https://www.youtube.com/user/BritishGas">YouTube</a></div></div><div><h3>Download our app</h3><div className="app-links"><a href="https://play.google.com/store/search?q=british%20gas&c=apps">Google Play</a><a href="https://apps.apple.com/gb/search?term=british%20gas">App Store</a></div></div><div><h3>We proudly support</h3><img className="safe-spaces" src={asset('safespaces.png')} alt="Safe Spaces" /></div></div>
    <div className="footer-columns">{Object.entries(footerGroups).map(([title, links]) => <div key={title}><h3>{title}</h3><ul>{links.map((link) => <li key={link}><a href={`${site}/search.html?q=${encodeURIComponent(link)}`}>{link}</a></li>)}</ul></div>)}</div>
    <div className="privacy"><h3>Manage my data</h3><LinkButton href={`${site}/privacy-policy.html`}>Cookie settings</LinkButton><a href={`${site}/privacy-policy.html`}>Cookie policy</a></div>
    <div className="footer-bottom"><img src={asset('logo.svg')} alt="British Gas" /><small>© British Gas 2026</small></div>
  </div></footer>;
}

function App() {
  return <><div className="top-area"><div className="gradient-background" aria-hidden="true"><div className="gradient-orbs"><div className="glow-top" /><div className="glow-bottom" /></div><div className="gradient-blend" /></div><Header /><main><Hero /><div className="service-panel"><Services /><Trust /></div><Stats /><Campaign /><Products /><Benefits /><Reviews /></main></div><Footer /></>;
}

createRoot(document.getElementById('root')).render(<App />);
