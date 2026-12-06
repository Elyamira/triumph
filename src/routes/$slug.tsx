import { createFileRoute, Link, notFound, redirect } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Check, Clock3, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { BookingLink, ContactStrip, HoursTable } from '../components/Layout';
import { conditionPages, legacyAliases, pages, site, type Page } from '../content/site';
import { getPage } from '../lib/cms';

export const Route = createFileRoute('/$slug')({
  loader: async ({ params }) => {
    const alias = legacyAliases[params.slug];
    if (alias) throw redirect({ to: `/${alias}` as never, statusCode: 301 });
    const local = pages.find(p => p.slug === params.slug);
    if (!local) throw notFound();
    const remote = await getPage(params.slug).catch(() => null);
    return remote ? { ...local, ...remote, image: remote.image || local.image, imageAlt: remote.imageAlt || local.imageAlt, intro: remote.intro ?? local.intro, sections: remote.sections ?? local.sections, faqs: remote.faqs ?? local.faqs, slug: local.slug } as Page : local;
  },
  head: ({ loaderData }) => {
    const page = loaderData as Page | undefined;
    return { meta: [
      { title: page?.seoTitle || `${page?.title || 'Chiropractic'} | Triumph Chiropractic LDN` },
      { name: 'description', content: page?.seoDescription || page?.description || '' },
      { property: 'og:title', content: page?.seoTitle || `${page?.title || 'Chiropractic'} | Triumph Chiropractic LDN` },
      { property: 'og:description', content: page?.seoDescription || page?.description || '' },
    ], links: [{ rel: 'canonical', href: `${site.siteUrl}/${page?.slug || ''}` }] };
  },
  component: ContentPage,
});

function ContentPage() {
  const page = Route.useLoaderData() as Page;
  const faqJsonLd = page.faqs?.length ? { '@context':'https://schema.org', '@type':'FAQPage', mainEntity:page.faqs.map(faq=>({'@type':'Question',name:faq.question,acceptedAnswer:{'@type':'Answer',text:faq.answer}})) } : null;
  const condition = ['lower-back-pain-london','neck-pain','headaches-london','pregnancy-maternity','womens-health-ladbroke-grove','tmj-pain'].includes(page.slug);
  return <>
    {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqJsonLd).replace(/</g,'\\u003c')}}/>}
    <section className="page-hero"><div className="wrap page-hero-grid"><div><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span>{condition ? <Link to={"/conditions" as never}>Conditions</Link> : <span>Triumph</span>}<span>/</span><span>{page.title}</span></div><p className="eyebrow">{condition ? 'Understanding your needs' : 'Triumph Chiropractic LDN · West London'}</p><h1>{page.title}</h1><p className="page-hero-lede">{page.description}</p><div className="hero-actions"><BookingLink/><a className="button button-outline" href={site.whatsappHref} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click">Ask us a question <ArrowUpRight size={16}/></a></div></div><div className="page-hero-art">{page.image ? <img src={page.image} alt={page.imageAlt || ''} loading="eager" decoding="async"/> : <div className="page-art-placeholder"><span>TRIUMPH</span><span>CARE · MOVEMENT · WELLBEING</span></div>}<span className="page-image-caption">A personal approach, at your pace.</span></div></div></section>
    <section className="page-intro section-pad"><div className="wrap page-intro-grid"><p className="eyebrow">A considered approach</p><div><p className="page-intro-copy">{page.intro}</p><p className="muted-copy">At Triumph, we take time to understand your experience and explain the options. Any care is guided by your individual circumstances and informed consent.</p></div></div></section>
    <section className="page-content section-pad"><div className="wrap page-content-grid"><article className="content-article">{page.sections.map((section,i)=><section className="content-block" key={section.title}><span className="content-index">{String(i+1).padStart(2,'0')}</span><div><h2>{section.title}</h2>{section.body?.map((paragraph,j)=><p key={j}>{paragraph}</p>)}{section.bullets && <ul className="content-bullets">{section.bullets.map(item=><li key={item}><Check size={16}/><span>{item}</span></li>)}</ul>}</div></section>)}
      {page.slug === 'pricing' && <div className="info-panel"><h3>Want to check a fee before booking?</h3><p>Send us a message and reception can confirm the current appointment options and prices.</p><a className="button" href={site.whatsappHref} target="_blank" rel="noopener noreferrer">Ask about fees <ArrowUpRight size={16}/></a></div>}
      {page.slug === 'reviews' && <div className="review-quote"><span className="quote-mark-small">“</span><blockquote>Maria helped me when my shoulder ached after an injury. I felt relief immediately after receiving massage from her. She's a lovely person, very professional and takes care about your wellbeing a lot.</blockquote><p>J. W. · Existing website testimonial</p>{site.googleReviewsUrl && <a className="arrow-link" href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer">Read more Google reviews <ArrowUpRight size={16}/></a>}</div>}
      {['contact','copy-of-lower-back-pain-1'].includes(page.slug) && <div className="contact-details"><a href={site.phoneHref} data-analytics-event="phone_click"><Phone size={17}/><span><small>Reception</small>{site.phone}</span></a><a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click"><Phone size={17}/><span><small>WhatsApp</small>{site.whatsapp}</span></a><a href={site.emailHref} data-analytics-event="email_click"><Mail size={17}/><span><small>Email</small>{site.email}</span></a><a href={site.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={17}/><span><small>Address</small>{site.address}</span></a></div>}
      {['contact','copy-of-lower-back-pain-1'].includes(page.slug) && <div className="contact-hours"><h3><Clock3 size={18}/> Reception hours</h3><HoursTable/></div>}
      {['team','chiropractic-team-ladbrokegrove'].includes(page.slug) && <div className="credential-note"><ShieldCheck size={20}/><p>Practitioner registration and qualifications should always be checked against the General Chiropractic Council register. <a href="https://www.gcc-uk.org/" target="_blank" rel="noopener noreferrer">Visit the GCC website <ArrowUpRight size={13}/></a></p></div>}
      </article><aside className="page-aside"><div className="aside-sticky"><p className="eyebrow">Here if you need us</p><h3>Not sure where to start?</h3><p>A short conversation can help you work out whether an appointment is the right next step.</p><a className="button button-full" href={site.whatsappHref} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click">Arrange a discovery call <ArrowUpRight size={16}/></a><a className="aside-contact" href={site.phoneHref}>{site.phone}</a><a className="aside-contact" href={site.emailHref}>{site.email}</a><div className="aside-divider"/><p className="aside-small">1.06 Grand Union Studios<br/>332 Ladbroke Grove, London W10 5AD</p><a className="arrow-link" href={site.mapUrl} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={15}/></a></div></aside></div></section>
    {page.faqs && page.faqs.length > 0 && <section className="faq-section section-pad"><div className="wrap faq-grid"><div><p className="eyebrow">A few things you might be wondering</p><h2 className="section-heading">Frequently <em>asked questions.</em></h2><p className="muted-copy">Still have a question? Get in touch and we’ll be happy to help.</p><a className="arrow-link" href={site.whatsappHref} target="_blank" rel="noopener noreferrer">Ask us directly <ArrowUpRight size={16}/></a></div><div className="faq-list">{page.faqs.map((faq,i)=><details key={faq.question} className="faq-item"><summary><span>{faq.question}</span><span className="faq-plus">+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>}
    {page.slug === 'conditions' && <section className="condition-index section-pad"><div className="wrap"><div className="condition-grid">{conditionPages.map((item,i)=><Link key={item.slug} to={`/${item.slug}` as never} className="condition-card"><span className="condition-number">0{i+1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="condition-arrow"><ArrowUpRight size={18}/></span></Link>)}</div><div className="corporate-callout"><div><p className="eyebrow">For organisations</p><h2>Workplace wellbeing</h2><p>Explore corporate chiropractic and workplace support for teams.</p></div><Link className="button button-outline" to={"/corporate-chiropractic" as never}>Corporate chiropractic <ArrowRight size={16}/></Link></div></div></section>}
    <section className="related-section section-pad"><div className="wrap"><div className="section-topline"><div><p className="eyebrow">Keep exploring</p><h2 className="section-heading">More from <em>Triumph.</em></h2></div><Link className="arrow-link" to={"/conditions" as never}>All conditions <ArrowUpRight size={16}/></Link></div><div className="related-grid">{pages.filter(p => p.slug !== page.slug && (condition ? ['chiropractic','first-appointment','team'].includes(p.slug) : ['conditions','first-appointment','contact'].includes(p.slug))).slice(0,3).map(p=><Link key={p.slug} to={`/${p.slug}` as never}><span>{p.title}</span><ArrowRight size={17}/></Link>)}</div></div></section>
    <ContactStrip/>
  </>;
}
