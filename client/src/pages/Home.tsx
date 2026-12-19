import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

type Language = "bn" | "en";
const copy = {
  bn: {
    nav: ["পরিচিতি", "কার্যক্রম", "ইভেন্ট", "গ্যালারি"],
    join: "যোগ দিন",
    eyebrow: "মাঠ · মানুষ · আমাদের এলাকা",
    title: <>একসাথে<br /><em>মাঠে,</em> একসাথে<br />এলাকায়।</>,
    lead: "খেলাধুলার আনন্দ আর মানুষের পাশে থাকার অঙ্গীকার—এই দুই শক্তিতেই গড়ে ওঠে আমাদের ক্লাব।",
    explore: "আমাদের গল্প জানুন",
    next: "পরের আয়োজন",
    tag: "স্থানীয় শক্তি, একসাথে",
    aboutKicker: "আমাদের পরিচয়",
    aboutTitle: "একটি ক্লাব।\nএকটি কমিউনিটি।",
    about: "POWJAN Somaj Kallyan Krira Jubo Sangha—খেলাধুলা, যুব উদ্যোগ ও সামাজিক কল্যাণকে এক সুতোয় বাঁধার একটি স্থানীয় প্ল্যাটফর্ম। মাঠের ভেতরে প্রতিযোগিতা, মাঠের বাইরে সহযোগিতা—দুটিই আমাদের পরিচয়ের অংশ।",
    aboutCta: "ক্লাবের কথা আরও জানুন",
    spirit: "আমাদের শক্তি",
    cards: [
      ["০১ / খেলাধুলা", "খেলায় গড়ি বন্ধন", "ফুটবল ও অন্যান্য ক্রীড়া আয়োজন—যেখানে অংশগ্রহণ, দলীয় চেতনা আর আনন্দই আসল জয়।"],
      ["০২ / যুব উদ্যোগ", "তারুণ্যের হাতে আগামী", "নতুন ভাবনা, নতুন আয়োজন। এলাকার তরুণদের একসাথে শেখা ও নেতৃত্ব দেওয়ার জায়গা।"],
      ["০৩ / সমাজসেবা", "মানুষের পাশে, সবসময়", "ক্রীড়ার বাইরেও—এলাকার মানুষের জন্য একসাথে কাজ, যত্ন আর সংযোগ গড়ে তোলা।"],
    ],
    fixtures: "ক্যালেন্ডারে রাখুন",
    eventTitle: "ক্লাবের খবর\nও আয়োজন",
    filters: ["সবগুলো", "খেলাধুলা", "কমিউনিটি"],
    events: [
      { kind: "খেলাধুলা", title: "বন্ধুত্বপূর্ণ ফুটবল ম্যাচ", detail: "প্রতিপক্ষ, সময় ও মাঠের তথ্য নিশ্চিত হলে এখানে জানানো হবে।", date: "তারিখ ঘোষণা হবে" },
      { kind: "কমিউনিটি", title: "এলাকার সাথে, এলাকার জন্য", detail: "পরবর্তী সামাজিক উদ্যোগের বিস্তারিত শিগগিরই প্রকাশিত হবে।", date: "বিস্তারিত আসছে" },
      { kind: "খেলাধুলা", title: "তরুণদের অনুশীলন সেশন", detail: "নতুন খেলোয়াড় ও আগ্রহীদের জন্য অংশগ্রহণের তথ্য যোগ হবে।", date: "সময় ঘোষণা হবে" },
    ],
    provisional: "নমুনা বিষয়বস্তু · নিশ্চিত তথ্য দিয়ে বদলে নিন",
    highlights: "আমাদের মানুষ",
    teamTitle: "একসাথে খেলি,\nএকসাথে এগোই।",
    teamCopy: "ক্লাবের খেলোয়াড়, স্বেচ্ছাসেবক ও সংগঠকদের পরিচয় এখানে যুক্ত হবে—সবার গল্পই এই পথচলার অংশ।",
    teamCta: "দলের পরিচিতি যোগ করুন",
    gallery: "গ্যালারি / প্রতিনিধিত্বমূলক ছবি",
    contactKicker: "যোগাযোগ",
    contactTitle: "আপনারও\nজায়গা আছে।",
    contactCopy: "সদস্য হতে, খেলতে বা কোনো উদ্যোগে যুক্ত হতে ক্লাবের সাথে কথা বলুন। প্রকাশের আগে নিশ্চিত ফোন নম্বর, ঠিকানা ও সামাজিক মাধ্যমের লিংক এখানে যোগ করুন।",
    address: "ক্লাবের ঠিকানা যোগ করুন",
    phone: "যোগাযোগ নম্বর যোগ করুন",
    cta: "ক্লাবের সাথে যোগাযোগ",
    footer: "এলাকার জন্য। একসাথে।",
    rep: "প্রতিনিধিত্বমূলক ভিজ্যুয়াল",
  },
  en: {
    nav: ["About", "What we do", "Events", "Gallery"], join: "Get involved",
    eyebrow: "THE FIELD · THE PEOPLE · OUR NEIGHBORHOOD",
    title: <>Together<br /><em>on the field,</em><br />together here.</>,
    lead: "A love of sport and a promise to show up for people — that’s the spirit behind our club.",
    explore: "Get to know us", next: "What’s next", tag: "LOCAL ROOTS, SHARED PURPOSE",
    aboutKicker: "WHO WE ARE", aboutTitle: "One club.\nOne community.",
    about: "POWJAN Somaj Kallyan Krira Jubo Sangha is a local platform bringing sport, youth initiatives and community welfare together. Competition on the field and cooperation beyond it are both part of who we are.",
    aboutCta: "More about the club", spirit: "WHAT MOVES US",
    cards: [["01 / SPORT", "Play brings us together", "Football and other sports, where participation, teamwork and joy are the real wins."], ["02 / YOUTH", "Tomorrow, in young hands", "A place for local young people to share ideas, learn together and lead."], ["03 / COMMUNITY", "Here for one another", "Beyond sport: working together to build care, connection and a stronger neighborhood." ]],
    fixtures: "SAVE THE DATE", eventTitle: "Club news\n& gatherings", filters: ["All", "Sport", "Community"],
    events: [{kind:"Sport",title:"Friendly football match",detail:"Opposition, kickoff and ground details will be posted when confirmed.",date:"Date to be announced"},{kind:"Community",title:"For our neighborhood",detail:"Details of the next community initiative will be shared soon.",date:"More details soon"},{kind:"Sport",title:"Youth practice session",detail:"Participation details for new and returning players will be added here.",date:"Time to be announced"}],
    provisional:"SAMPLE CONTENT · REPLACE WITH CONFIRMED DETAILS", highlights:"THE PEOPLE BEHIND IT", teamTitle:"Play together.\nMove forward.", teamCopy:"Meet the players, volunteers and organizers who make this club what it is. Their stories belong here.", teamCta:"Add club team details", gallery:"GALLERY / REPRESENTATIVE IMAGES", contactKicker:"SAY HELLO", contactTitle:"There’s room\nfor you here.", contactCopy:"Want to join, play or take part in an initiative? Get in touch. Add the club’s confirmed phone, address and social links before publishing.", address:"Add confirmed club address", phone:"Add confirmed contact number", cta:"Contact the club", footer:"For our neighborhood. Together.", rep:"Representative visual",
  },
} as const;

const photos = ["/manus-storage/public/async-images/LuV6X4XfHCwMW8LVlNLhEJ/image-2.webp", "/manus-storage/public/async-images/LuV6X4XfHCwMW8LVlNLhEJ/image-3.webp"];

export default function Home() {
  const [lang, setLang] = useState<Language>("bn");
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const filterMap: Record<string,string> = lang === "bn" ? {সবগুলো:"All",খেলাধুলা:"Sport",কমিউনিটি:"Community"} : {All:"All",Sport:"Sport",Community:"Community"};
  const events = t.events.filter((event) => filter === "All" || event.kind === filter);
  const jump = (id: string) => { document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); setMenuOpen(false); };
  return <main lang={lang === "bn" ? "bn" : "en"}>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="POWJAN home"><span className="brand-mark"><span>প</span></span><span className="brand-text"><strong>POWJAN</strong><small>SOMAJ KALLYAN KRIRA JUBO SANGHA</small></span></a>
      <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">{t.nav.map((item,i)=><button key={item} onClick={()=>jump(["about","work","events","gallery"][i])}>{item}</button>)}<button className="nav-join" onClick={()=>jump("contact")}>{t.join}<ArrowUpRight size={15}/></button></nav>
      <div className="header-tools"><button className="lang-toggle" aria-label="Change language" onClick={()=>setLang(lang === "bn" ? "en" : "bn")}><span className={lang==="bn"?"active":""}>বাং</span><i>/</i><span className={lang==="en"?"active":""}>EN</span></button><button className="mobile-toggle" aria-label={menuOpen?"Close menu":"Open menu"} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button></div>
    </header>
    <section className="hero" id="top"><div className="hero-image"/><div className="hero-grain"/><div className="hero-content"><div className="eyebrow light"><span className="eyebrow-dot"/>{t.eyebrow}</div><h1>{t.title}</h1><p className="hero-lead">{t.lead}</p><button className="hero-cta" onClick={()=>jump("about")}>{t.explore}<ArrowDownRight size={18}/></button></div><div className="hero-bottom"><span>{t.tag}</span><span className="hero-scroll">SCROLL TO EXPLORE <ChevronDown size={15}/></span></div><div className="hero-index">01—04</div><span className="hero-caption">{t.rep}</span></section>
    <section className="ticker" aria-label="Club values"><div className="ticker-track">{[0,1,2,3].map(i=><span key={i}>SPORT <b>✳</b> COMMUNITY <b>✳</b> TOGETHER <b>✳</b> আমাদের এলাকা <b>✳</b></span>)}</div></section>
    <section className="about section-wrap" id="about"><div className="section-label"><span>01</span> / {t.aboutKicker}</div><div className="about-grid"><h2>{t.aboutTitle}</h2><div className="about-copy"><p>{t.about}</p><button className="text-link" onClick={()=>jump("work")}>{t.aboutCta}<ArrowUpRight size={17}/></button></div></div><div className="about-foot"><span>POWJAN · ESTABLISHED IN COMMUNITY</span><span>SPORT × SERVICE × YOUTH</span></div></section>
    <section className="work-section" id="work"><div className="section-wrap"><div className="work-head"><div><div className="section-label"><span>02</span> / {t.spirit}</div><h2>{lang==="bn"?<>আমাদের <em>চালিকাশক্তি</em></>:<>What we<br/><em>stand for.</em></>}</h2></div><span className="side-note">{lang==="bn"?"খেলার বাইরেও, একসাথে।":"MORE THAN SPORT. ALWAYS TOGETHER."}</span></div><div className="pillar-grid">{t.cards.map((card,i)=><article className="pillar-card" key={card[0]}><span className="pillar-index">{card[0]}</span><span className="pillar-symbol">{["◉","↗","✳"][i]}</span><h3>{card[1]}</h3><p>{card[2]}</p><span className="pillar-arrow"><ArrowUpRight size={20}/></span></article>)}</div></div></section>
    <section className="events-section section-wrap" id="events"><div className="events-head"><div><div className="section-label"><span>03</span> / {t.fixtures}</div><h2>{t.eventTitle}</h2></div><div className="event-filters">{t.filters.map((f)=><button key={f} className={filter===filterMap[f]?"selected":""} onClick={()=>setFilter(filterMap[f])}>{f}</button>)}</div></div><div className="event-list">{events.map((event,i)=><article className="event-row" key={event.title}><div className="event-number">0{i+1}</div><div className="event-date">{event.date}</div><div className="event-info"><span>{event.kind}</span><h3>{event.title}</h3><p>{event.detail}</p></div><ArrowUpRight className="event-arrow" size={22}/></article>)}</div><p className="provisional-note">✳ &nbsp;{t.provisional}</p></section>
    <section className="team-band"><div className="team-copy"><div className="section-label"><span>04</span> / {t.highlights}</div><h2>{t.teamTitle}</h2><p>{t.teamCopy}</p><button className="light-link" onClick={()=>jump("contact")}>{t.teamCta}<ArrowUpRight size={17}/></button></div><div className="team-image" role="img" aria-label={t.rep}><span>{t.rep}</span></div><div className="band-stamp">P<br/>J</div></section>
    <section className="gallery-section section-wrap" id="gallery"><div className="gallery-heading"><div className="section-label"><span>05</span> / MOMENTS</div><h2>{lang==="bn"?"একসাথে পথচলার কিছু মুহূর্ত":"Moments along the way"}</h2><span className="gallery-caption">{t.gallery}</span></div><div className="photo-grid"><figure className="photo-large"><img src={photos[0]} alt={t.rep}/><figcaption><span>01 / {lang==="bn"?"মাঠের গল্প":"ON THE FIELD"}</span><span>{t.rep}</span></figcaption></figure><figure className="photo-small"><img src={photos[1]} alt={t.rep}/><figcaption><span>02 / {lang==="bn"?"কমিউনিটির গল্প":"IN OUR COMMUNITY"}</span><span>{t.rep}</span></figcaption></figure></div></section>
    <section className="contact-section" id="contact"><div className="contact-inner"><div className="section-label light"><span>06</span> / {t.contactKicker}</div><h2>{t.contactTitle}</h2><p>{t.contactCopy}</p><a className="contact-cta" href="mailto:" onClick={(e)=>e.preventDefault()}>{t.cta}<ArrowUpRight size={19}/></a><div className="contact-details"><div><span>LOCATION</span><strong>{t.address}</strong></div><div><span>PHONE</span><strong>{t.phone}</strong></div></div></div><div className="contact-orbit">P</div></section>
    <footer className="site-footer"><a className="brand footer-brand" href="#top"><span className="brand-mark"><span>প</span></span><span className="brand-text"><strong>POWJAN</strong><small>SOMAJ KALLYAN KRIRA JUBO SANGHA</small></span></a><span>{t.footer}</span><span>© POWJAN · {new Date().getFullYear()}</span></footer>
  </main>;
}
