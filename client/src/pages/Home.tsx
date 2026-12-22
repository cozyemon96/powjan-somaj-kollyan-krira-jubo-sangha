import { useState } from "react";
import {
  ArrowUpRight,
  Bell,
  Building2,
  ChevronRight,
  Facebook,
  HeartPulse,
  Home as HomeIcon,
  Menu,
  Phone,
  ShieldAlert,
  Trophy,
  UsersRound,
  X,
} from "lucide-react";

type Language = "bn" | "en";
type Room = "home" | "club" | "rankings" | "village" | "contact";
type UpdateCategory = "all" | "sports" | "community" | "notices";

const content = {
  bn: {
    brand: "পৌজান সমাজ কল্যাণ ক্রীড়া যুব সংঘ",
    short: "Powjan",
    tagline: "ক্লাবের পরিচয়, গ্রামের সেবা",
    nav: ["হোম", "ক্লাব", "র‍্যাংকিং", "গ্রাম তথ্য", "যোগাযোগ"],
    heroTitle: "একটি ক্লাব।\nএকটি গ্রামের পাশে।",
    heroText: "খেলাধুলা, সামাজিক কাজ ও মানুষের প্রয়োজনীয় তথ্য—সবকিছু এক ছাদের নিচে, সহজভাবে।",
    clubButton: "ক্লাব সম্পর্কে",
    villageButton: "রক্তদাতার তথ্য",
    roomsTitle: "দুইটি ঘর,",
    roomsHighlight: "একটি ঠিকানা।",
    clubRoom: "ক্লাবের ঘর",
    villageRoom: "গ্রামের সেবা",
    clubRoomText: "আমাদের সংগঠন, কার্যক্রম ও ছবির গল্প।",
    villageRoomText: "গ্রামের মানুষের প্রয়োজনীয় তথ্য এক জায়গায়।",
    updates: "সর্বশেষ আপডেট",
    updateCategories: { all: "সব", sports: "খেলাধুলা", community: "সামাজিক কাজ", notices: "নোটিশ" },
    sampleLabel: "নমুনা · নিশ্চিত তথ্য নয়",
    updateSamples: [
      { category: "sports", title: "নমুনা: ক্রীড়া আয়োজন", text: "এটি কেবল নকশার জন্য নমুনা; নিশ্চিত তথ্য, তারিখ ও স্থান পরে যোগ হবে।" },
      { category: "community", title: "নমুনা: সামাজিক উদ্যোগ", text: "এটি কেবল নকশার জন্য নমুনা; নিশ্চিত তথ্য, তারিখ ও স্থান পরে যোগ হবে।" },
      { category: "notices", title: "নমুনা: ক্লাব নোটিশ", text: "এটি কেবল নকশার জন্য নমুনা; নিশ্চিত তথ্য, তারিখ ও স্থান পরে যোগ হবে।" },
    ],
    emergency: "জরুরি সেবা",
    emergencyText: "যাচাইকৃত যোগাযোগের তথ্য পরে যোগ হবে।",
    pending: "তথ্য যাচাই করে পরে যোগ হবে",
    gallery: "ছবির সংগ্রহ",
    galleryText: "টুর্নামেন্টের মাঠের ছবি এবং পুরোনো দলীয় আর্কাইভ আলাদা করে রাখা হয়েছে।",
    clubTitle: "আমাদের ক্লাব",
    clubIntro: "পৌজান সমাজ কল্যাণ ক্রীড়া যুব সংঘ খেলাধুলা, যুব নেতৃত্ব ও সামাজিক কল্যাণকে একসঙ্গে এগিয়ে নেওয়ার একটি স্থানীয় সংগঠন।",
    history: "ক্লাবের ইতিহাস",
    historyText: "প্রতিষ্ঠার সময় ও ক্লাবের ইতিহাস নিশ্চিত হলে এখানে যোগ করা হবে।",
    committee: "কমিটি ও সদস্য",
    committeeText: "অনুমোদিত কমিটি ও সদস্যদের পরিচিতি নিশ্চিত হলে এখানে প্রকাশ করা হবে।",
    activities: "আমাদের কাজ",
    activityItems: ["ফুটবল ও ক্রীড়া আয়োজন", "যুবদের নেতৃত্ব ও অংশগ্রহণ", "রক্তদান ও সামাজিক সহায়তা"],
    team: "খেলোয়াড় পরিচিতি",
    teamText: "অনুমোদিত খেলোয়াড়দের পরিচিতি পরে যোগ হবে।",
    achievements: "অর্জন",
    achievementsText: "যাচাইকৃত ফলাফল ও অর্জনের তথ্য পরে যোগ হবে।",
    archive: "পুরোনো দলীয় ছবি",
    archiveText: "তারিখ বা আয়োজন সম্পর্কে নিশ্চিত তথ্য ছাড়া আর্কাইভের ছবি দেখানো হয়েছে।",
    villageTitle: "গ্রাম তথ্য",
    villageIntro: "গ্রামের মানুষের প্রয়োজনীয় তথ্য এক জায়গায় তুলে ধরার উদ্যোগ।",
    blood: "রক্তদাতা",
    bloodText: "যাচাইকৃত ও সম্মতিদানকারী রক্তদাতার তথ্য পরে যোগ হবে।",
    institutions: "প্রতিষ্ঠান",
    institutionsText: "যাচাইকৃত স্থানীয় প্রতিষ্ঠানের তথ্য পরে যোগ হবে।",
    expatriates: "প্রবাসী",
    expatriatesText: "যাচাইকৃত তথ্য ও অনুমতি পাওয়া গেলে এখানে যোগ হবে।",
    directory: "দ্রুত যোগাযোগ তালিকা",
    health: "হাসপাতাল / অ্যাম্বুলেন্স",
    electricity: "বিদ্যুৎ অফিস",
    police: "জরুরি সহায়তা",
    contactTitle: "ক্লাবের সঙ্গে যুক্ত হোন",
    contactText: "ক্লাবের কার্যক্রম বা সামাজিক উদ্যোগ সম্পর্কে জানতে অফিসিয়াল গ্রুপে যোগাযোগ করুন।",
    addressLabel: "ঠিকানা / ADDRESS",
    address: "নিশ্চিত ঠিকানা পরে যোগ হবে",
    phoneLabel: "ফোন / PHONE",
    phone: "অনুমোদিত ক্লাব প্রতিনিধির নম্বর পরে যোগ হবে",
    facebook: "অফিশিয়াল Facebook গ্রুপ",
    powjanTv: "Powjan TV · স্থানীয় বাসিন্দার পেজ, ক্লাবের পেজ নয়",
    join: "অফিশিয়াল গ্রুপে যান",
    footer: "এলাকার জন্য। একসাথে।",
    rankingKicker: "খেলাভিত্তিক র‍্যাংকিং",
    rankingTitle: "মাঠের খেলা,\nর‍্যাংকিং এক জায়গায়।",
    rankingIntro: "ফুটবল, ক্রিকেট, ব্যাডমিন্টন ও অন্যান্য খেলার র‍্যাংকিং এখানে দেখা যাবে।",
    rankingEmpty: "এখনো কোনো র‍্যাংকিং প্রকাশিত হয়নি",
    rankingEmptyText: "দল ও খেলোয়াড়, ম্যাচের ফলাফল এবং পয়েন্টের নিয়ম যাচাই হলে তালিকা প্রকাশিত হবে।",
    rankingStatus: "যাচাইকৃত তথ্যের অপেক্ষায়",
    rankingDataPolicy: "নিশ্চিত ফলাফল ও অনুমোদিত পয়েন্টের নিয়ম ছাড়া কোনো অবস্থান দেখানো হবে না।",
  },
  en: {
    brand: "Powjan Somaj Kallyan Krira Jubo Sangha",
    short: "Powjan",
    tagline: "Club identity, village service",
    nav: ["Home", "Club", "Rankings", "Village info", "Contact"],
    heroTitle: "One club.\nHere for a village.",
    heroText: "Sport, community work and useful local information—under one simple roof.",
    clubButton: "About the club",
    villageButton: "Blood donor information",
    roomsTitle: "Two spaces,",
    roomsHighlight: "one community.",
    clubRoom: "The club room",
    villageRoom: "Village services",
    clubRoomText: "Our organization, activities and photo stories.",
    villageRoomText: "Useful information for the local community.",
    updates: "Latest updates",
    updateCategories: { all: "All", sports: "Sports", community: "Community", notices: "Notices" },
    sampleLabel: "SAMPLE · NOT CONFIRMED",
    updateSamples: [
      { category: "sports", title: "Sample: sports activity", text: "Illustrative design content only; confirmed details, date and venue will be added later." },
      { category: "community", title: "Sample: community initiative", text: "Illustrative design content only; confirmed details, date and venue will be added later." },
      { category: "notices", title: "Sample: club notice", text: "Illustrative design content only; confirmed details, date and venue will be added later." },
    ],
    emergency: "Emergency services",
    emergencyText: "Verified contact information will be added later.",
    pending: "Details will be added after verification",
    gallery: "Photo archive",
    galleryText: "Tournament-ground photos and the older team archive are kept separately.",
    clubTitle: "Our club",
    clubIntro: "Powjan Somaj Kallyan Krira Jubo Sangha brings sport, youth leadership and community welfare together for the local community.",
    history: "Club history",
    historyText: "The founding date and club history will be added when confirmed.",
    committee: "Committee & members",
    committeeText: "Approved committee and member profiles will be published when confirmed.",
    activities: "What we do",
    activityItems: ["Football and sports events", "Youth leadership and participation", "Blood donation and community support"],
    team: "Player profiles",
    teamText: "Approved player profiles will be added later.",
    achievements: "Achievements",
    achievementsText: "Verified results and achievements will be added later.",
    archive: "Older team photos",
    archiveText: "Archive photos are shown without unverified dates or event names.",
    villageTitle: "Village information",
    villageIntro: "An initiative to bring useful information for the local community together.",
    blood: "Blood donors",
    bloodText: "Verified donor information, shared with consent, will be added later.",
    institutions: "Institutions",
    institutionsText: "Verified information about local institutions will be added later.",
    expatriates: "Expatriates",
    expatriatesText: "Details will be added when verified and approved for sharing.",
    directory: "Quick contact directory",
    health: "Hospital / ambulance",
    electricity: "Electricity office",
    police: "Emergency help",
    contactTitle: "Get involved with the club",
    contactText: "For information about club activities or community initiatives, contact the official group.",
    addressLabel: "ADDRESS / ঠিকানা",
    address: "Confirmed address will be added later",
    phoneLabel: "PHONE / ফোন",
    phone: "Authorized club representative number to be added",
    facebook: "Official Facebook group",
    powjanTv: "Powjan TV · a local resident's page, not the club's page",
    join: "Visit the official group",
    footer: "For our neighborhood. Together.",
    rankingKicker: "SPORTS STANDINGS",
    rankingTitle: "From the field\nto the standings.",
    rankingIntro: "Standings for football, cricket, badminton and other sports will be listed here.",
    rankingEmpty: "No rankings have been published yet",
    rankingEmptyText: "Standings will appear after teams and players, match results, and points rules are verified.",
    rankingStatus: "AWAITING VERIFIED DATA",
    rankingDataPolicy: "No positions will be shown without confirmed results and approved points rules.",
  },
} as const;

const updateCategories: UpdateCategory[] = ["all", "sports", "community", "notices"];

const emergencyItems = [
  { icon: HeartPulse, key: "health" },
  { icon: Building2, key: "electricity" },
  { icon: ShieldAlert, key: "police" },
] as const;

const rankingSports = [
  { id: "football", bn: "ফুটবল", en: "Football", bnColumns: ["ক্রম", "দল", "ম্যাচ", "জয়", "ড্র", "হার", "পয়েন্ট"], enColumns: ["Rank", "Team", "Played", "Won", "Draw", "Lost", "Points"] },
  { id: "cricket", bn: "ক্রিকেট", en: "Cricket", bnColumns: ["ক্রম", "দল", "ম্যাচ", "জয়", "হার", "নেট রান রেট", "পয়েন্ট"], enColumns: ["Rank", "Team", "Played", "Won", "Lost", "Net run rate", "Points"] },
  { id: "badminton", bn: "ব্যাডমিন্টন", en: "Badminton", bnColumns: ["ক্রম", "খেলোয়াড় / জুটি", "ম্যাচ", "জয়", "হার", "জয়ের হার", "পয়েন্ট"], enColumns: ["Rank", "Player / pair", "Played", "Won", "Lost", "Win rate", "Points"] },
  { id: "other", bn: "অন্যান্য", en: "Other sports", bnColumns: ["ক্রম", "দল / খেলোয়াড়", "ম্যাচ", "জয়", "হার", "পয়েন্ট"], enColumns: ["Rank", "Team / player", "Played", "Won", "Lost", "Points"] },
] as const;

const clubFacebook = "https://www.facebook.com/share/g/1GX3j5CGCy/";
const powjanTvFacebook = "https://www.facebook.com/share/1cnGVDbbAq/";

export default function Home() {
  const [lang, setLang] = useState<Language>("bn");
  const [room, setRoom] = useState<Room>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sport, setSport] = useState<(typeof rankingSports)[number]["id"]>("football");
  const [updateCategory, setUpdateCategory] = useState<UpdateCategory>("all");
  const t = content[lang];
  const selectedSport = rankingSports.find((item) => item.id === sport) ?? rankingSports[0];
  const navRooms: Room[] = ["home", "club", "rankings", "village", "contact"];
  const go = (next: Room) => {
    setRoom(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const PageIcon = room === "club" ? UsersRound : room === "rankings" ? Trophy : room === "village" ? Building2 : HomeIcon;
  const updates = t.updateSamples.filter((item) => updateCategory === "all" || item.category === updateCategory);

  return (
    <main className="powjan-site" lang={lang}>
      <header className="powjan-header">
        <button className="powjan-brand" onClick={() => go("home")} aria-label={t.brand}>
          <span className="powjan-mark">প</span>
          <span><strong>{t.short}</strong><small>{t.brand}</small></span>
        </button>
        <nav className={menuOpen ? "powjan-nav open" : "powjan-nav"} aria-label={lang === "bn" ? "প্রধান নেভিগেশন" : "Main navigation"}>
          {t.nav.map((item, index) => (
            <button key={item} className={room === navRooms[index] ? "active" : ""} onClick={() => go(navRooms[index])}>
              {item}
            </button>
          ))}
          <a className="powjan-join" href={clubFacebook} target="_blank" rel="noreferrer">
            {t.join}<ArrowUpRight size={16} />
          </a>
        </nav>
        <div className="powjan-tools">
          <button className="powjan-lang" onClick={() => setLang(lang === "bn" ? "en" : "bn")} aria-label={lang === "bn" ? "Switch to English" : "বাংলায় দেখুন"}>
            <b className={lang === "bn" ? "selected" : ""}>বাং</b> / <b className={lang === "en" ? "selected" : ""}>EN</b>
          </button>
          <button className="powjan-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {room === "home" && (
        <>
          <section className="powjan-hero">
            <div className="powjan-hero-photo" />
            <div className="powjan-hero-content">
              <span className="powjan-kicker">{t.tagline}</span>
              <h1>{t.heroTitle}</h1>
              <p>{t.heroText}</p>
              <div className="powjan-hero-actions">
                <button onClick={() => go("village")} className="primary-action"><HeartPulse size={18} />{t.villageButton}</button>
                <button onClick={() => go("club")} className="secondary-action"><UsersRound size={18} />{t.clubButton}</button>
              </div>
            </div>
            <div className="powjan-hero-label">{t.brand}</div>
          </section>

          <section className="powjan-rooms">
            <div className="powjan-section-head">
              <span>01 / {t.tagline}</span>
              <h2>{t.roomsTitle}<br /><em>{t.roomsHighlight}</em></h2>
            </div>
            <div className="powjan-room-grid">
              <button className="room-card club-room" onClick={() => go("club")}>
                <span className="room-number">01</span><UsersRound size={32} /><h3>{t.clubRoom}</h3><p>{t.clubRoomText}</p><ChevronRight />
              </button>
              <button className="room-card village-room" onClick={() => go("village")}>
                <span className="room-number">02</span><Building2 size={32} /><h3>{t.villageRoom}</h3><p>{t.villageRoomText}</p><ChevronRight />
              </button>
            </div>
          </section>

          <section className="powjan-update-section">
            <div className="powjan-section-head compact">
              <span>02 / {t.updates}</span><h2>{t.updates}</h2>
            </div>
            <div className="update-filters" role="group" aria-label={lang === "bn" ? "আপডেটের ধরন বেছে নিন" : "Filter updates by category"}>
              {updateCategories.map((category) => (
                <button key={category} type="button" aria-pressed={updateCategory === category} className={updateCategory === category ? "active" : ""} onClick={() => setUpdateCategory(category)}>
                  {t.updateCategories[category]}
                </button>
              ))}
            </div>
            <div className="update-card-grid">
              {updates.map((item) => (
                <article className="update-card" key={item.category}>
                  <div className="update-card-heading"><Bell size={18} /><span>{t.updateCategories[item.category as UpdateCategory]}</span></div>
                  <span className="update-sample">{t.sampleLabel}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="emergency-card home-emergency">
              <div className="emergency-title"><ShieldAlert /><div><span>{t.emergency}</span><p>{t.emergencyText}</p></div></div>
              {emergencyItems.slice(0, 2).map((item) => {
                const ItemIcon = item.icon;
                return <div className="emergency-pending" key={item.key}><ItemIcon size={18} /><span>{t[item.key]}</span><strong>{t.pending}</strong></div>;
              })}
            </div>
          </section>

          <section className="powjan-proof">
            <div>
              <span className="powjan-kicker">03 / {t.gallery}</span><h2>{t.gallery}</h2><p>{t.galleryText}</p>
              <button onClick={() => go("club")}>{t.clubButton}<ArrowUpRight size={16} /></button>
            </div>
            <div className="proof-images">
              <img src="/images/powjan-tournament-1.jpg" alt="Tournament-ground photo" />
              <img src="/images/powjan-tournament-2.jpg" alt="Tournament-ground photo" />
            </div>
          </section>
        </>
      )}

      {room === "club" && (
        <section className="powjan-page-section">
          <div className="powjan-page-hero club-page">
            <div className="club-page-copy"><PageIcon /><span>01 / {t.clubRoom}</span><h1>{t.clubTitle}</h1><p>{t.clubIntro}</p></div>
            <div className="club-page-visual"><span>{lang === "bn" ? "ক্লাবের পরিচিত ছবি পরে যোগ হবে" : "An approved club image will be added"}</span></div>
          </div>
          <div className="club-content-grid">
            <article><span className="powjan-kicker">01 / {t.history}</span><h2>{t.history}</h2><p>{t.historyText}</p></article>
            <article><span className="powjan-kicker">02 / {t.committee}</span><h2>{t.committee}</h2><p>{t.committeeText}</p></article>
            <article><span className="powjan-kicker">03 / {t.activities}</span><h2>{t.activities}</h2><ul>{t.activityItems.map((item) => <li key={item}><Trophy size={19} />{item}<ChevronRight size={17} /></li>)}</ul></article>
            <article className="club-showcase-card">
              <span className="powjan-kicker">04 / {t.team}</span><h2>{t.team}</h2><p>{t.teamText}</p>
              <div className="committee-placeholder"><UsersRound /><span>{t.pending}</span></div>
            </article>
            <article className="club-showcase-card">
              <span className="powjan-kicker">05 / {t.achievements}</span><h2>{t.achievements}</h2><p>{t.achievementsText}</p>
              <div className="committee-placeholder"><Trophy /><span>{t.pending}</span></div>
            </article>
          </div>
          <div className="club-gallery">
            <div><span className="powjan-kicker">06 / {t.archive}</span><h2>{t.archive}</h2><p>{t.archiveText}</p></div>
            <div className="proof-images three-up">
              <img src="/images/drive/club/old/old-01.jpeg" alt="Older team photo archive" />
              <img src="/images/drive/club/old/old-02.jpeg" alt="Older team photo archive" />
              <img src="/images/drive/club/old/old-03.jpeg" alt="Older team photo archive" />
            </div>
          </div>
        </section>
      )}

      {room === "rankings" && (
        <section className="powjan-rankings-page">
          <div className="powjan-page-hero rankings-hero">
            <Trophy aria-hidden="true" size={25} /><span>02 / {t.rankingKicker}</span><h1>{t.rankingTitle}</h1><p>{t.rankingIntro}</p>
          </div>
          <div className="rankings-content">
            <div className="rankings-section-head">
              <span className="rankings-overline">{lang === "bn" ? "খেলাভিত্তিক তালিকা" : "SPORT-SPECIFIC STANDINGS"}</span>
              <span className="rankings-status"><i aria-hidden="true" />{t.rankingStatus}</span>
            </div>
            <div className="ranking-sport-tabs" role="group" aria-label={lang === "bn" ? "খেলা বেছে নিন" : "Choose a sport"}>
              {rankingSports.map((item) => <button type="button" key={item.id} aria-pressed={sport === item.id} className={sport === item.id ? "active" : ""} onClick={() => setSport(item.id)}>{lang === "bn" ? item.bn : item.en}</button>)}
            </div>
            <div className="ranking-table-card">
              <div className="ranking-table-heading">
                <div><span>{lang === "bn" ? "নির্বাচিত খেলা" : "SELECTED SPORT"}</span><h2>{lang === "bn" ? selectedSport.bn : selectedSport.en}</h2></div>
                <b>{lang === "bn" ? "র‍্যাংকিং" : "STANDINGS"}</b>
              </div>
              <div className="ranking-table-scroll">
                <table aria-label={lang === "bn" ? `${selectedSport.bn} র‍্যাংকিং` : `${selectedSport.en} standings`}>
                  <thead><tr>{(lang === "bn" ? selectedSport.bnColumns : selectedSport.enColumns).map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
                  <tbody><tr><td colSpan={selectedSport.bnColumns.length}><div className="ranking-empty-state"><span className="ranking-empty-mark"><Trophy size={18} /></span><strong>{t.rankingEmpty}</strong><p>{t.rankingEmptyText}</p></div></td></tr></tbody>
                </table>
              </div>
            </div>
            <p className="ranking-data-policy"><ShieldAlert size={17} /><span>{t.rankingDataPolicy}</span></p>
          </div>
        </section>
      )}

      {room === "village" && (
        <section className="powjan-page-section">
          <div className="powjan-page-hero village-page"><PageIcon /><span>03 / {t.villageRoom}</span><h1>{t.villageTitle}</h1><p>{t.villageIntro}</p></div>
          <div className="village-feature-grid">
            <article><HeartPulse /><h3>{t.blood}</h3><p>{t.bloodText}</p></article>
            <article><Building2 /><h3>{t.institutions}</h3><p>{t.institutionsText}</p></article>
            <article><UsersRound /><h3>{t.expatriates}</h3><p>{t.expatriatesText}</p></article>
          </div>
          <section className="donor-section">
            <div className="directory-heading"><div><span className="powjan-kicker">01 / {t.blood}</span><h2>{t.blood}</h2></div></div>
            <div className="empty-directory"><HeartPulse /><p>{t.bloodText}</p></div>
          </section>
          <section className="directory-section">
            <span className="powjan-kicker">02 / {t.directory}</span><h2>{t.directory}</h2>
            <div className="emergency-directory">
              {emergencyItems.map((item) => {
                const ItemIcon = item.icon;
                return <div className="emergency-directory-pending" key={item.key}><ItemIcon /><div><span>{t[item.key]}</span><strong>{t.pending}</strong></div></div>;
              })}
            </div>
          </section>
        </section>
      )}

      {room === "contact" && (
        <section className="powjan-contact-page">
          <span className="powjan-kicker">04 / {t.nav[4]}</span><h1>{t.contactTitle}</h1><p>{t.contactText}</p>
          <div className="contact-grid">
            <div><span>{t.addressLabel}</span><strong>{t.address}</strong></div>
            <div><span>{t.phoneLabel}</span><strong>{t.phone}</strong></div>
            <a href={clubFacebook} target="_blank" rel="noreferrer"><Facebook /><strong>{t.facebook}</strong><ArrowUpRight /></a>
            <a href={powjanTvFacebook} target="_blank" rel="noreferrer"><Facebook /><strong>{t.powjanTv}</strong><ArrowUpRight /></a>
          </div>
          <a className="primary-action contact-join" href={clubFacebook} target="_blank" rel="noreferrer"><UsersRound size={18} />{t.join}<ArrowUpRight size={16} /></a>
        </section>
      )}

      <footer className="powjan-footer"><span><b>{t.short}</b> · {t.footer}</span><span>© Powjan · {new Date().getFullYear()}</span></footer>
      <nav className="powjan-mobile-nav" aria-label={lang === "bn" ? "বিভাগ নেভিগেশন" : "Section navigation"}>
        {navRooms.map((id, index) => {
          const icons = [HomeIcon, UsersRound, Trophy, Building2, Phone];
          const NavIcon = icons[index];
          return <button aria-current={room === id ? "page" : undefined} className={room === id ? "active" : ""} key={id} onClick={() => go(id)}><NavIcon size={18} /><span>{t.nav[index]}</span></button>;
        })}
      </nav>
    </main>
  );
}
