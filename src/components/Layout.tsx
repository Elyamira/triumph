import { useState, type ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowUpRight, ChevronDown, Menu, X, Instagram, Facebook, Phone, Mail } from 'lucide-react';
import { conditionPages, servicePages, site } from '../content/site';
import { useDisclosure } from '../hooks/useDisclosure';

const moreLinks = [
  {slug:'pricing',title:'Fees & pricing'},
  {slug:'reviews',title:'Patient reviews'},
  {slug:'copy-of-chiropractic',title:'Privacy policy'},
  {slug:'disclaimer',title:'Disclaimer'},
];

const aboutLinks = [
  { slug:'your-chiropractic-journey', title:'Your chiropractic journey' },
  { slug:'what-is-chiropractic-ladbrokegrove', title:'What is chiropractic?' },
  { slug:'chiropractic-team-ladbrokegrove', title:'Meet the team' },
];

export function BookingLink({ className = 'button', children }: { className?: string; children?: ReactNode }) {
  const hasBooking = Boolean(site.bookingUrl);
  return <a className={className} href={site.bookingUrl || site.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Book an appointment (opens in a new tab)" data-analytics-event="booking_click">{children || 'Book an appointment'}<ArrowUpRight size={16} aria-hidden="true" /></a>;
}

function NavDropdown({ label, id, links, active }: { label:string; id:string; links:{slug:string;title:string}[]; active:boolean }) {
  const disclosure = useDisclosure();
  return <div className="nav-dropdown" onMouseEnter={disclosure.open} onMouseLeave={disclosure.close}>
    <button type="button" className={`navlink nav-dropdown-trigger ${active?'navlink-active':''}`} aria-expanded={disclosure.isOpen} aria-haspopup="true" aria-controls={id} onClick={disclosure.toggle}>{label}<ChevronDown className="chevron" size={14} strokeWidth={1.8} aria-hidden="true" /></button>
    {disclosure.isOpen && <div className="dropdown-panel" id={id}>{links.map(item=><Link key={item.slug} to={`/${item.slug}` as never} onClick={disclosure.close}>{item.title}</Link>)}</div>}
  </div>;
}

export function Header() {
  const menu = useDisclosure();
  const [mobileGroup,setMobileGroup] = useState<'about'|'services'|'conditions'|null>(null);
  const pathname = useRouterState({select:s=>s.location.pathname});
  const isActive = (slugs:string[]) => slugs.some(slug=>pathname===`/${slug}`);
  const about = aboutLinks;
  const services = servicePages.map(p=>({slug:p.slug,title:p.title}));
  const conditions = conditionPages.map(p=>({slug:p.slug,title:p.title}));
  const mobileSection = (name:'about'|'services'|'conditions',label:string,links:{slug:string;title:string}[]) => <div className="mobile-group">
    <button type="button" className="mobile-group-toggle" aria-expanded={mobileGroup===name} onClick={()=>setMobileGroup(v=>v===name?null:name)}>{label}<span>{mobileGroup===name?'−':'+'}</span></button>
    {mobileGroup===name && <div className="mobile-group-links">{links.map(item=><Link key={item.slug} to={`/${item.slug}` as never} onClick={menu.close}>{item.title}</Link>)}</div>}
  </div>;
  return <>
    <div className="topline"><div className="wrap topline-inner"><span>Chiropractic in Notting Hill · West London</span><div><a href={site.phoneHref} data-analytics-event="phone_click">{site.phone}</a><span className="topline-dot">·</span><a href={site.emailHref} data-analytics-event="email_click">Email the clinic</a></div></div></div>
    <header className="site-header"><div className="wrap header-inner">
      <Link to="/" className="brand" aria-label="Triumph Chiropractic LDN home"><span className="brand-word">triumph<span>.</span></span><span className="brand-sub">CHIROPRACTIC LONDON</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <NavDropdown label="About" id="about-menu" links={about} active={isActive(about.map(x=>x.slug))}/>
        <NavDropdown label="Services" id="services-menu" links={services} active={isActive(services.map(x=>x.slug))}/>
        <NavDropdown label="Conditions" id="conditions-menu" links={conditions} active={isActive(conditions.map(x=>x.slug)) || pathname==='/conditions'}/>
        <Link to={"/chiropractic-faqs" as never} className={pathname==='/chiropractic-faqs'?'navlink navlink-active':'navlink'}>FAQs</Link>
        <Link to={"/blog-1" as never} className={pathname==='/blog-1'?'navlink navlink-active':'navlink'}>Journal</Link>
        <Link to={"/copy-of-lower-back-pain-1" as never} className={pathname==='/copy-of-lower-back-pain-1'?'navlink navlink-active':'navlink'}>Contact</Link>
        <NavDropdown label="More" id="more-menu" links={moreLinks} active={isActive(moreLinks.map(x=>x.slug))}/>
        <BookingLink className="button button-small">Book now</BookingLink>
      </nav>
      <button className="menu-toggle" aria-label={menu.isOpen?'Close navigation':'Open navigation'} aria-expanded={menu.isOpen} onClick={menu.toggle}>{menu.isOpen?<X size={23}/>:<Menu size={23}/>}</button>
    </div>
    {menu.isOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
      {mobileSection('about','About',about)}{mobileSection('services','Services',services)}{mobileSection('conditions','Conditions',conditions)}
      <Link to={"/chiropractic-faqs" as never} onClick={menu.close}>FAQs</Link><Link to={"/blog-1" as never} onClick={menu.close}>Journal</Link><Link to={"/copy-of-lower-back-pain-1" as never} onClick={menu.close}>Contact</Link>
      <Link to={"/pricing" as never} onClick={menu.close}>Fees & pricing</Link><Link to={"/reviews" as never} onClick={menu.close}>Patient reviews</Link>
      <BookingLink className="button"/>
    </nav>}
    </header>
  </>;
}

export function Footer() {
  return <footer className="site-footer"><div className="wrap footer-grid">
    <div className="footer-brand"><Link to="/" className="brand brand-light"><span className="brand-word">triumph<span>.</span></span><span className="brand-sub">CHIROPRACTIC LONDON</span></Link><p>A considered, personal approach to chiropractic care in West London.</p><div className="social-links">{site.instagramUrl&&<a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={19}/></a>}{site.facebookUrl&&<a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={19}/></a>}</div></div>
    <div><p className="footer-label">Find us</p><p className="footer-copy">{site.address}</p><Link className="footer-link" to={"/concierge-chiropractic-w10" as never}>Concierge chiropractic <ArrowUpRight size={14}/></Link><a className="footer-link" href={site.mapUrl} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={14}/></a></div>
    <div><p className="footer-label">Get in touch</p><div className="footer-contact"><a href={site.phoneHref} data-analytics-event="phone_click"><Phone size={15}/>{site.phone}</a><a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click"><Phone size={15}/>WhatsApp {site.whatsapp}</a><a href={site.emailHref} data-analytics-event="email_click"><Mail size={15}/>{site.email}</a></div><p className="footer-label footer-hours-label">More information</p><div className="footer-legal"><Link to={"/pricing" as never}>Fees & pricing</Link><Link to={"/reviews" as never}>Patient reviews</Link><Link to={"/copy-of-chiropractic" as never}>Privacy policy</Link><Link to={"/disclaimer" as never}>Disclaimer</Link></div></div>
  </div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Triumph Chiropractic LDN</span><span>Website information is general and is not a substitute for individual clinical advice.</span><Link to={"/copy-of-lower-back-pain-1" as never}>Contact</Link></div></footer>;
}

export function ContactStrip(){return <section className="contact-strip"><div className="wrap contact-strip-inner"><div><p className="eyebrow eyebrow-light">Start with a conversation</p><h2>Not sure where to begin?</h2><p>Arrange a complimentary 15-minute discovery call or ask us a question.</p></div><div className="contact-strip-actions"><a className="button button-cream" href={site.whatsappHref} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click">WhatsApp the clinic <ArrowUpRight size={16}/></a><BookingLink className="text-link-light">Book an appointment</BookingLink></div></div></section>;}

export function HoursTable(){return <div className="hours-table">{site.hours.map(([day,hours])=><div key={day}><span>{day}</span><span>{hours}</span></div>)}</div>;}
