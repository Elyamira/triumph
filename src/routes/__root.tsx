import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { Header, Footer } from '../components/Layout';
import '../styles.css';
export const Route = createRootRoute({
  head: () => ({ links:[{rel:'icon',href:'/favicon.svg',type:'image/svg+xml'}], meta: [
    { charSet:'utf-8' }, { name:'viewport', content:'width=device-width, initial-scale=1' },
    { name:'theme-color', content:'#f8f6f0' }, { name:'robots', content:'index,follow,max-image-preview:large' },
  ] }),
  notFoundComponent: () => <section className="page-hero"><div className="wrap" style={{paddingBlock:'100px'}}><p className="eyebrow">Page not found</p><h1 style={{fontSize:'clamp(3rem,7vw,5rem)'}}>Let's get you <em>back on track.</em></h1><p className="page-hero-lede">The page you're looking for may have moved. You can head back to the homepage or get in touch with the clinic.</p><a className="button" href="/">Back to homepage</a></div></section>,
  component: RootComponent,
});
function RootComponent(){
  const clinicJsonLd={ '@context':'https://schema.org', '@type':'Chiropractor', name:'Triumph Chiropractic LDN', url:'https://www.triumphchiro-ldn.com/', telephone:'+44 734 430 7929', email:'hello@triumphchiro-ldn.com', address:{'@type':'PostalAddress',streetAddress:'1.06 Grand Union Studios, 332 Ladbroke Grove',addressLocality:'London',postalCode:'W10 5AD',addressCountry:'GB'}, areaServed:['Notting Hill','Ladbroke Grove','West London'], openingHoursSpecification:[{ '@type':'OpeningHoursSpecification',dayOfWeek:'Monday',opens:'10:00',closes:'12:00'},{ '@type':'OpeningHoursSpecification',dayOfWeek:'Tuesday',opens:'10:00',closes:'12:00'},{ '@type':'OpeningHoursSpecification',dayOfWeek:'Wednesday',opens:'14:00',closes:'19:00'},{ '@type':'OpeningHoursSpecification',dayOfWeek:'Thursday',opens:'16:00',closes:'19:00'},{ '@type':'OpeningHoursSpecification',dayOfWeek:'Friday',opens:'10:00',closes:'12:00'},{ '@type':'OpeningHoursSpecification',dayOfWeek:'Saturday',opens:'11:00',closes:'14:00'}]};
  return <html lang="en-GB"><head><HeadContent/>{/* HMDG HEADER TRACKING: insert the supplied header snippet here. */}</head><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(clinicJsonLd)}}/><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content" className="min-h-screen"><Outlet/></main><Footer/>{/* HMDG BODY TRACKING: insert the supplied body/noscript snippet here. */}<Scripts/></body></html>;
}
