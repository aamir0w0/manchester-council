import { useState, useEffect, useRef } from "react";

// ─── SHARED DATA ────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { page: "home", icon: "fa-house", label: "Home" },
  { page: "accessibility", icon: "fa-universal-access", label: "Accessibility" },
  { page: "about", icon: "fa-circle-info", label: "About Us" },
  { page: "contact", icon: "fa-envelope", label: "Contact Us" },
];

const FOOTER_LINKS = [
  "Contact us", "Site map", "Emergency contacts",
  "Terms & Conditions", "Complaints", "Privacy & Cookies", "Accessibility Statement"
];

const SOCIAL_ICONS = [
  { icon: "fa-envelope", label: "Email updates" },
  { icon: "fa-brands fa-x-twitter", label: "X / Twitter" },
  { icon: "fa-brands fa-facebook-f", label: "Facebook" },
  { icon: "fa-brands fa-linkedin-in", label: "LinkedIn" },
  { icon: "fa-brands fa-youtube", label: "YouTube" },
  { icon: "fa-brands fa-instagram", label: "Instagram" },
];

const CAROUSEL_SLIDES = [
  {
    bg: "linear-gradient(135deg,#7b2d8b 0%,#9c3daa 40%,#c05fbf 70%,#d494d4 100%)",
    circleBg: "rgba(80,10,100,0.7)",
    lines: ["International", "Women's", "Day 2026"],
    title: "International Women's Day 2026",
    desc: "Celebrate with your community on Saturday 7 March.",
    btn: "Find out what's happening",
  },
  {
    bg: "linear-gradient(135deg,#1a3a6b 0%,#1e5799 50%,#2980b9 100%)",
    circleBg: "rgba(10,30,80,0.7)",
    lines: ["Manchester", "Spring", "Festival 2026"],
    title: "Manchester Spring Festival 2026",
    desc: "Enjoy events across the city throughout April and May.",
    btn: "See the programme",
  },
  {
    bg: "linear-gradient(135deg,#1a6b3a 0%,#27ae60 50%,#2ecc71 100%)",
    circleBg: "rgba(10,60,20,0.7)",
    lines: ["Green", "Manchester", "Week 2026"],
    title: "Green Manchester Week 2026",
    desc: "Join the city's biggest sustainability drive this June.",
    btn: "Get involved",
  },
  {
    bg: "linear-gradient(135deg,#6b3a1a 0%,#c0392b 50%,#e74c3c 100%)",
    circleBg: "rgba(80,10,10,0.7)",
    lines: ["Community", "Awards", "Night 2026"],
    title: "Community Awards Night 2026",
    desc: "Nominate your local heroes before the deadline on 30 April.",
    btn: "Submit a nomination",
  },
];

const SERVICE_TILES = [
  { label: "Parking", icon: "fa-square-parking" },
  { label: "Schools, education and childcare", icon: "fa-school" },
  { label: "Make a payment", icon: "fa-credit-card" },
  { label: "Environmental problems", icon: "fa-leaf" },
  { label: "Parks, leisure and the arts", icon: "fa-tree" },
  { label: "Libraries", icon: "fa-book-open" },
  { label: "Planning and regeneration", icon: "fa-city" },
  { label: "Homes and property", icon: "fa-house-chimney" },
  { label: "Licences and permissions", icon: "fa-id-card" },
  { label: "People and communities", icon: "fa-people-group" },
  { label: "Crime and antisocial behaviour", icon: "fa-shield-halved" },
  { label: "Business and investment", icon: "fa-chart-line" },
  { label: "Consultations and surveys", icon: "fa-clipboard-list" },
  { label: "Taxis and private hire", icon: "fa-taxi" },
  { label: "Births, marriages and deaths", icon: "fa-scroll" },
  { label: "Waste and recycling", icon: "fa-recycle" },
  { label: "Roads and transport", icon: "fa-road" },
  { label: "Health and social care", icon: "fa-heart-pulse" },
];

const TIMELINE_ITEMS = [
  { year: "1838", icon: "fa-scroll", title: "Borough Incorporation", desc: "Manchester was incorporated as a municipal borough under the Municipal Corporations Act 1835, establishing its first elected town council." },
  { year: "1853", icon: "fa-crown", title: "City Status Granted", desc: "Manchester was granted city status — only the second such grant since the Reformation." },
  { year: "1877", icon: "fa-building-columns", title: "Manchester Town Hall Opens", desc: "The iconic Manchester Town Hall on Albert Square was completed, designed by Alfred Waterhouse in the Gothic Revival style." },
  { year: "1974", icon: "fa-map", title: "Metropolitan Borough Council", desc: "Following local government reorganisation, Manchester City Council became a metropolitan borough council." },
  { year: "2002", icon: "fa-trophy", title: "Commonwealth Games", desc: "Manchester hosted the XVII Commonwealth Games, showcasing the city's transformation and international stature." },
  { year: "2011", icon: "fa-handshake", title: "Greater Manchester Combined Authority", desc: "Manchester City Council became a founding member of the Greater Manchester Combined Authority." },
  { year: "2026", icon: "fa-star", title: "Town Hall Reopens", desc: "Completion of the major refurbishment programme for the Grade I listed Manchester Town Hall." },
];

const STATS = [
  { number: "627,700", label: "People call Manchester home" },
  { number: "96", label: "Elected councillors across 32 wards" },
  { number: "426,000", label: "People in employment in the city" },
  { number: "£1bn+", label: "Annual budget investing in Manchester" },
];

const LEADERS = [
  { icon: "fa-user-tie", name: "Bev Craig", role: "Leader of the Council", desc: "Providing political leadership and strategic direction for the city, working with the Cabinet to deliver the Our Manchester Strategy." },
  { icon: "fa-user-tie", name: "Tom Stannard", role: "Chief Executive", desc: "Manchester's Chief Executive since early 2025, leading the Council's 7,000-strong workforce delivering services for 627,700 residents." },
  { icon: "fa-people-group", name: "96 Councillors", role: "Elected Representatives", desc: "Elected across 32 wards, with one third of seats up for election each year. The Council has been under Labour majority since 1971." },
];

const WARDS = [
  { icon: "fa-city", name: "City Centre", desc: "The economic and cultural heart — home to universities, major employers and world-class venues." },
  { icon: "fa-tree", name: "Didsbury & Chorlton", desc: "Vibrant residential suburbs known for independent businesses and extensive green spaces." },
  { icon: "fa-industry", name: "Hulme & Moss Side", desc: "Areas of significant regeneration investment with strong community identity and rich heritage." },
  { icon: "fa-building", name: "Wythenshawe", desc: "One of Europe's largest planned housing estates, receiving major investment under the district programme." },
  { icon: "fa-graduation-cap", name: "Fallowfield", desc: "Home to the University of Manchester campus and a large student and young professional community." },
  { icon: "fa-water", name: "Gorton & Levenshulme", desc: "Diverse communities in east Manchester benefiting from targeted regeneration and transport investment." },
];

// ─── SHARED COMPONENTS ──────────────────────────────────────────────────────

function Header({ currentPage, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#1a1a2e] border-b border-[#ffffff18] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          onClick={() => setPage("home")}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded bg-[#c8102e] flex items-center justify-center text-white text-lg">
            <i className="fa-solid fa-building-columns" />
          </div>
          <div className="text-left leading-tight hidden sm:block">
            <div className="text-white font-black text-sm tracking-widest">MANCHESTER</div>
            <div className="text-[#c8102e] font-bold text-xs tracking-widest">CITY COUNCIL</div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.page}
              onClick={() => setPage(link.page)}
              className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-all duration-200 ${
                currentPage === link.page
                  ? "bg-[#c8102e] text-white"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <i className={`fa-solid ${link.icon} text-xs`} />
              {link.label}
            </button>
          ))}
        </nav>

        {/* Search */}
        <div className="hidden lg:flex items-center bg-white/10 border border-white/20 rounded overflow-hidden">
          <input
            type="text"
            placeholder="Search (e.g. Council Tax)"
            className="bg-transparent text-white placeholder-gray-400 text-sm px-3 py-2 w-48 outline-none"
          />
          <button className="px-3 py-2 bg-[#c8102e] text-white hover:bg-[#a00d26] transition-colors">
            <i className="fa-solid fa-magnifying-glass text-sm" />
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white text-xl p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#12122a] border-t border-white/10 px-4 pb-4">
          <div className="flex flex-col gap-1 pt-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link.page}
                onClick={() => { setPage(link.page); setMenuOpen(false); }}
                className={`flex items-center gap-3 px-4 py-3 rounded text-sm font-medium text-left transition-all ${
                  currentPage === link.page ? "bg-[#c8102e] text-white" : "text-gray-300 hover:bg-white/10"
                }`}
              >
                <i className={`fa-solid ${link.icon} w-4`} />
                {link.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center bg-white/10 border border-white/20 rounded overflow-hidden">
            <input type="text" placeholder="Search..." className="bg-transparent text-white placeholder-gray-400 text-sm px-3 py-2 flex-1 outline-none" />
            <button className="px-3 py-2 bg-[#c8102e] text-white">
              <i className="fa-solid fa-magnifying-glass text-sm" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer({ setPage }) {
  return (
    <footer className="bg-[#0d0d1f] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Logo */}
          <button onClick={() => setPage("home")} className="flex items-center gap-3 group w-fit">
            <div className="w-10 h-10 rounded bg-[#c8102e] flex items-center justify-center text-white text-lg">
              <i className="fa-solid fa-building-columns" />
            </div>
            <div className="text-left leading-tight">
              <div className="text-white font-black text-sm tracking-widest">MANCHESTER</div>
              <div className="text-[#c8102e] font-bold text-xs tracking-widest">CITY COUNCIL</div>
            </div>
          </button>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-4 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a key={link} href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <span className="text-xs text-gray-500 uppercase tracking-widest">Social & Email Updates</span>
            <div className="flex items-center gap-2 flex-wrap">
              {SOCIAL_ICONS.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  title={s.label}
                  className="w-9 h-9 rounded bg-white/10 hover:bg-[#c8102e] flex items-center justify-center text-gray-300 hover:text-white transition-all duration-200 text-sm"
                >
                  <i className={`fa-solid ${s.icon}`} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-6">
        <div className="max-w-7xl mx-auto text-center text-xs text-gray-500">
          &copy; 2026 Manchester City Council. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────────────────

function AlertBanner({ onClose }) {
  return (
    <div className="bg-[#c8102e] text-white px-6 py-4 flex items-start gap-4 relative">
      <i className="fa-solid fa-triangle-exclamation text-xl mt-0.5 shrink-0" />
      <div className="flex-1">
        <div className="font-black text-sm tracking-wider mb-1">COUNCIL TAX AND BENEFITS FORMS UNAVAILABLE</div>
        <p className="text-sm text-red-100">
          Some of our Council Tax and benefits forms will be unavailable from 7pm on Wednesday 25 February until 7pm on Saturday 28 February. This is due to essential maintenance.
        </p>
      </div>
      <button onClick={onClose} className="shrink-0 text-white/80 hover:text-white text-xl p-1">
        <i className="fa-solid fa-xmark" />
      </button>
    </div>
  );
}

function ServiceCard({ title, icon, links }) {
  return (
    <div className="bg-[#1e1e35] border border-white/10 rounded-xl p-6 flex items-start justify-between gap-4 hover:border-[#c8102e]/50 transition-all duration-300 group">
      <div className="flex-1">
        <h2 className="text-white font-bold text-lg mb-3">{title}</h2>
        <ul className="space-y-2">
          {links.map((link) => (
            <li key={link}>
              <a href="#" className="text-[#7eb3ff] hover:text-white text-sm flex items-center gap-2 transition-colors">
                <i className="fa-solid fa-chevron-right text-xs text-[#c8102e]" />
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="text-4xl text-[#c8102e]/40 group-hover:text-[#c8102e]/70 transition-colors">
        <i className={`fa-solid ${icon}`} />
      </div>
    </div>
  );
}

function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % CAROUSEL_SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = CAROUSEL_SLIDES[current];

  return (
    <div className="relative overflow-hidden rounded-2xl" style={{ background: slide.bg, transition: "background 0.6s ease" }}>
      <div className="flex flex-col md:flex-row items-center gap-8 p-8 md:p-12">
        {/* Circle */}
        <div
          className="w-48 h-48 rounded-full flex items-center justify-center shrink-0 text-center"
          style={{ background: slide.circleBg }}
        >
          <div className="text-white font-black leading-tight px-4">
            {slide.lines.map((line, i) => (
              <div key={i} className={i === 0 ? "text-sm" : i === 1 ? "text-xl" : "text-sm"}>
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 text-white">
          <h2 className="text-2xl md:text-3xl font-black mb-3">{slide.title}</h2>
          <p className="text-white/80 mb-6">{slide.desc}</p>
          <a href="#" className="inline-block bg-white text-gray-900 font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            {slide.btn}
          </a>
        </div>

        {/* Dots + arrows */}
        <div className="flex flex-col items-center gap-4 shrink-0">
          <div className="flex md:flex-col gap-2">
            {CAROUSEL_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-white scale-125" : "bg-white/40"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrent((current - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length)}
              className="w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors"
            >
              <i className="fa-solid fa-chevron-left text-xs" />
            </button>
            <button
              onClick={() => setCurrent((current + 1) % CAROUSEL_SLIDES.length)}
              className="w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors"
            >
              <i className="fa-solid fa-chevron-right text-xs" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomePage() {
  const [alertVisible, setAlertVisible] = useState(true);

  return (
    <div className="bg-[#13132a] min-h-screen">
      {alertVisible && <AlertBanner onClose={() => setAlertVisible(false)} />}

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Featured cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ServiceCard title="Council Tax" icon="fa-house" links={["Pay council tax", "Council tax discounts and exemptions", "Change your details"]} />
          <ServiceCard title="Bins" icon="fa-trash-can" links={["Order a bin, box or bags", "Get rid of a large unwanted item", "Check your bin day"]} />
          <ServiceCard title="Work" icon="fa-briefcase" links={["See job vacancies", "Get job-seeking advice", "Apprenticeships"]} />
          <ServiceCard title="Benefits and support" icon="fa-wallet" links={["Claim benefits", "Housing Benefit", "View benefit claims"]} />
        </div>

        {/* Service tiles */}
        <div>
          <h2 className="text-white font-black text-xl mb-4 uppercase tracking-wide">All Services</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {SERVICE_TILES.map((tile) => (
              <a
                key={tile.label}
                href="#"
                className="bg-[#1e1e35] border border-white/10 rounded-xl p-4 flex flex-col items-center justify-between gap-3 hover:bg-[#c8102e]/20 hover:border-[#c8102e]/50 transition-all duration-200 group text-center"
              >
                <i className={`fa-solid ${tile.icon} text-2xl text-[#c8102e]/70 group-hover:text-[#c8102e] transition-colors`} />
                <span className="text-xs text-gray-300 group-hover:text-white leading-tight">{tile.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Carousel */}
        <Carousel />

        {/* News & Events */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#1e1e35] border border-white/10 rounded-xl p-6">
            <h2 className="text-white font-black text-lg mb-4 flex items-center gap-2">
              <i className="fa-solid fa-newspaper text-[#c8102e]" />
              Latest News
            </h2>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm py-3 border-b border-white/10">
                Manchester rolls out red carpet for galaxy of music stars as BRITs effect brings welcome business boost to city
              </li>
              <li className="py-3 border-b border-white/10">
                <a href="#" className="text-[#7eb3ff] hover:text-white text-sm transition-colors">Council approves £1 billion 2026/27 budget to improve Manchester</a>
              </li>
              <li className="py-3">
                <a href="#" className="text-[#7eb3ff] hover:text-white text-sm transition-colors">Council Leader responds to incident at Manchester Central Mosque</a>
              </li>
            </ul>
            <a href="#" className="mt-4 inline-block bg-[#c8102e] text-white text-sm font-bold px-5 py-2 rounded hover:bg-[#a00d26] transition-colors">
              Read all news
            </a>
          </div>

          <div className="bg-[#1e1e35] border border-white/10 rounded-xl p-6">
            <h2 className="text-white font-black text-lg mb-4 flex items-center gap-2">
              <i className="fa-solid fa-calendar-days text-[#c8102e]" />
              Upcoming Events
            </h2>
            <ul className="space-y-3">
              <li className="py-3 border-b border-white/10">
                <a href="#" className="text-[#7eb3ff] hover:text-white text-sm transition-colors block mb-1">International Women's Day Celebration 2026</a>
                <span className="text-xs text-gray-500">7 March 2026</span>
              </li>
            </ul>
            <a href="#" className="mt-4 inline-block bg-[#c8102e] text-white text-sm font-bold px-5 py-2 rounded hover:bg-[#a00d26] transition-colors">
              List all events
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ABOUT PAGE ──────────────────────────────────────────────────────────────

function AboutPage({ setPage }) {
  return (
    <div className="bg-[#13132a] min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0d0d1f] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <span className="inline-flex items-center gap-2 bg-[#c8102e]/20 text-[#c8102e] border border-[#c8102e]/40 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <i className="fa-solid fa-city" /> About the Council
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            Serving <span className="text-[#c8102e]">Manchester</span><br />Since 1838
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mb-8 leading-relaxed">
            Manchester City Council is the local authority for the city of Manchester — delivering essential services, shaping the city's future and working in partnership with communities.
          </p>
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-5 py-4 w-fit">
            <i className="fa-solid fa-shield-halved text-[#c8102e] text-xl" />
            <div className="text-gray-300 text-sm">
              Our motto: <strong className="text-white">Concilio et Labore</strong> — "By wisdom and effort"
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-[#c8102e] py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((s) => (
            <div key={s.number}>
              <div className="text-3xl md:text-4xl font-black text-white mb-1">{s.number}</div>
              <div className="text-red-200 text-xs md:text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Who we are */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="text-[#c8102e] text-xs font-black uppercase tracking-widest mb-2">Who We Are</div>
            <h2 className="text-white text-2xl font-black mb-4">Manchester City Council</h2>
            <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
              <p>The Council provides the <strong className="text-white">majority of local government services</strong> in Manchester — from collecting bins and managing roads to supporting vulnerable residents, funding schools and planning the city's future growth.</p>
              <p>Our headquarters is <strong className="text-white">Manchester Town Hall</strong> on Albert Square, a Grade I listed Victorian Gothic building completed in 1877 — one of the finest examples of civic architecture in England.</p>
              <p>Manchester has had an elected local authority since <strong className="text-white">1838</strong>, when the town was incorporated as a municipal borough. City status was granted in <strong className="text-white">1853</strong>.</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#c8102e]/20 to-[#1e1e35] border border-[#c8102e]/30 rounded-2xl p-8 text-center">
            <i className="fa-solid fa-building-columns text-[#c8102e] text-6xl mb-4" />
            <div className="text-white font-bold text-lg mb-2">Manchester Town Hall</div>
            <div className="text-gray-400 text-sm leading-relaxed">
              Albert Square, Manchester<br />
              Completed 1877 · Grade I Listed<br />
              Refurbishment completion: 2026
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <div className="text-[#c8102e] text-xs font-black uppercase tracking-widest mb-2">Our History</div>
          <h2 className="text-white text-2xl font-black mb-2">A Journey Through Time</h2>
          <p className="text-gray-400 text-sm mb-8">From a market town to one of Europe's most dynamic cities — a journey spanning nearly two centuries of civic governance.</p>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-[#c8102e]/30" />
            <div className="space-y-6">
              {TIMELINE_ITEMS.map((item) => (
                <div key={item.year} className="flex gap-6 items-start pl-0">
                  <div className="relative z-10 w-12 h-12 rounded-full bg-[#c8102e] flex items-center justify-center text-white text-sm shrink-0">
                    <i className={`fa-solid ${item.icon}`} />
                  </div>
                  <div className="bg-[#1e1e35] border border-white/10 rounded-xl p-5 flex-1 hover:border-[#c8102e]/40 transition-colors">
                    <div className="text-[#c8102e] font-black text-sm mb-1">{item.year}</div>
                    <h3 className="text-white font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership */}
        <div>
          <div className="text-[#c8102e] text-xs font-black uppercase tracking-widest mb-2">Council Leadership</div>
          <h2 className="text-white text-2xl font-black mb-8">Our Leaders</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERS.map((l) => (
              <div key={l.name} className="bg-[#1e1e35] border border-white/10 rounded-xl p-6 hover:border-[#c8102e]/40 transition-colors text-center">
                <div className="w-16 h-16 rounded-full bg-[#c8102e]/20 border border-[#c8102e]/40 flex items-center justify-center text-[#c8102e] text-2xl mx-auto mb-4">
                  <i className={`fa-solid ${l.icon}`} />
                </div>
                <h3 className="text-white font-bold text-lg mb-1">{l.name}</h3>
                <div className="text-[#c8102e] text-xs font-bold uppercase tracking-wide mb-3">{l.role}</div>
                <p className="text-gray-400 text-sm leading-relaxed">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Wards */}
        <div className="bg-[#1e1e35] border border-white/10 rounded-2xl p-8">
          <div className="text-[#c8102e] text-xs font-black uppercase tracking-widest mb-2">Manchester's 32 Wards</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-white text-2xl font-black mb-4">Local Communities</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">Manchester is divided into 32 local areas called wards. Each ward is represented by three councillors elected to serve four-year terms.</p>
              <p className="text-gray-400 text-sm leading-relaxed">Wards range from the dense urban communities of Hulme and Ancoats to the leafy suburbs of Didsbury and Chorlton.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WARDS.map((w) => (
                <div key={w.name} className="bg-[#13132a] border border-white/10 rounded-xl p-4 hover:border-[#c8102e]/40 transition-colors">
                  <h4 className="text-white font-bold text-sm mb-1 flex items-center gap-2">
                    <i className={`fa-solid ${w.icon} text-[#c8102e] text-xs`} />
                    {w.name}
                  </h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-[#c8102e] to-[#8b0d20] rounded-2xl p-10 text-center">
          <h2 className="text-white text-3xl font-black mb-3">Get in Touch with the Council</h2>
          <p className="text-red-100 mb-8 max-w-xl mx-auto">Whether you need to report an issue, access a service or find out more about how the Council works — we're here to help.</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: "fa-phone", label: "Contact us" },
              { icon: "fa-map-location-dot", label: "Find your councillor" },
              { icon: "fa-file-lines", label: "Council meetings" },
              { icon: "fa-universal-access", label: "Accessibility" },
            ].map((btn) => (
              <a key={btn.label} href="#" className="flex items-center gap-2 bg-white text-[#c8102e] font-bold text-sm px-5 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                <i className={`fa-solid ${btn.icon}`} />
                {btn.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CONTACT PAGE ────────────────────────────────────────────────────────────

function ContactPage() {
  return (
    <div className="bg-[#13132a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="md:w-64 shrink-0">
            <div className="bg-[#1e1e35] border border-white/10 rounded-xl overflow-hidden sticky top-24">
              <div className="bg-[#c8102e] px-4 py-3">
                <h4 className="text-white font-black text-sm uppercase tracking-wide">People and communities</h4>
              </div>
              <ul className="p-2">
                {["Contact us", "Feedback about this website"].map((item, i) => (
                  <li key={item}>
                    <a
                      href="#"
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        i === 0 ? "bg-[#c8102e]/20 text-[#c8102e] border-l-2 border-[#c8102e]" : "text-gray-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main */}
          <main className="flex-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#c8102e]/20 border border-[#c8102e]/40 flex items-center justify-center text-[#c8102e] text-xl">
                <i className="fa-solid fa-comments" />
              </div>
              <h1 className="text-white font-black text-3xl">Contact us</h1>
            </div>

            <div className="bg-[#1e1e35] border-l-4 border-[#c8102e] rounded-r-xl p-5 mb-6 text-gray-300 text-sm">
              You can order most services, pay for things, and find information quickly and easily on this website.
            </div>

            <p className="text-gray-300 text-sm mb-4">Please go to the relevant part of the website to find what you want:</p>

            <ul className="space-y-3 mb-8 ml-4">
              {[
                <>Go to the service you want from the <a href="#" className="text-[#7eb3ff] hover:text-white">home page</a>, or use the search bar to find what you need</>,
                <>To make a payment, go to the <a href="#" className="text-[#7eb3ff] hover:text-white">payments page</a></>,
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                  <i className="fa-solid fa-chevron-right text-[#c8102e] text-xs mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-6">
              {[
                {
                  heading: "In an emergency",
                  content: <>In certain extreme circumstances, where there's an immediate threat to health and safety, phone one of our <a href="#" className="text-[#7eb3ff] hover:text-white">emergency numbers</a>.</>,
                  icon: "fa-phone",
                },
                {
                  heading: "Can't find what you want online?",
                  content: <a href="#" className="text-[#7eb3ff] hover:text-white font-medium">See other ways to get in touch</a>,
                  icon: "fa-magnifying-glass",
                },
                {
                  heading: "Accessibility",
                  content: <><a href="#" className="text-[#7eb3ff] hover:text-white font-medium">See how we can help you access our online services</a><p className="mt-2 text-gray-400">You can also <a href="#" className="text-[#7eb3ff] hover:text-white">contact us using SignVideo Web Access</a>, an online sign language video interpretation service.</p></>,
                  icon: "fa-universal-access",
                },
              ].map((section) => (
                <div key={section.heading} className="bg-[#1e1e35] border border-white/10 rounded-xl p-6 hover:border-[#c8102e]/30 transition-colors">
                  <h3 className="text-white font-bold text-base mb-3 flex items-center gap-2">
                    <i className={`fa-solid ${section.icon} text-[#c8102e] text-sm`} />
                    {section.heading}
                  </h3>
                  <div className="text-gray-300 text-sm leading-relaxed">{section.content}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                Was this page helpful? <i className="fa-solid fa-chevron-down text-xs" />
              </a>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

// ─── ACCESSIBILITY PAGE ──────────────────────────────────────────────────────

const COLOUR_THEMES = [
  { key: "standard", label: "Standard", bg: "#1e1e35", text: "#e2e8f0", accent: "#c8102e" },
  { key: "highcontrast", label: "High contrast", bg: "#000000", text: "#ffffff", accent: "#ffff00" },
  { key: "cream", label: "Cream", bg: "#fdfbf0", text: "#1a1a1a", accent: "#8b4513" },
  { key: "blue", label: "Contrast blue", bg: "#003087", text: "#ffffff", accent: "#ffd700" },
];

function AccessibilityPage() {
  const [textSize, setTextSize] = useState("Standard");
  const [font, setFont] = useState("Standard");
  const [letterSpacing, setLetterSpacing] = useState("Standard");
  const [selectedTheme, setSelectedTheme] = useState("standard");
  const [savedSettings, setSavedSettings] = useState(false);

  const theme = COLOUR_THEMES.find((t) => t.key === selectedTheme);

  const previewStyle = {
    backgroundColor: theme.bg,
    color: theme.text,
    fontSize: textSize === "Extra Large" ? "1.2rem" : textSize === "Large" ? "1.05rem" : "0.9rem",
    fontFamily: font === "Arial" ? "Arial, sans-serif" : font === "Verdana" ? "Verdana, sans-serif" : "inherit",
    letterSpacing: letterSpacing === "Wide" ? "0.08em" : "normal",
  };

  return (
    <div className="bg-[#13132a] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-white font-black text-3xl mb-2">User settings</h1>

        <div className="bg-[#1e1e35] border-l-4 border-[#c8102e] rounded-r-xl p-5 mb-8 text-gray-300 text-sm">
          In this section you can adapt this website to meet your needs. The settings you create on this page will be saved for future visits. If you wish to return to the standard settings, click the "Reset site settings" button.
        </div>

        <h2 className="text-white font-black text-xl mb-3">Access Keys</h2>
        <p className="text-gray-400 text-sm mb-8 leading-relaxed">
          We haven't used access keys as they can often interfere with the default keyboard shortcuts of modern browsers. The content is easily tab-navigable and screen-reader friendly. We have tried to make our site as accessible as possible, read our <a href="#" className="text-[#7eb3ff] hover:text-white">accessibility statement</a>.
        </p>

        {/* Text Settings */}
        <div className="bg-[#1e1e35] border border-white/10 rounded-2xl p-6 mb-6">
          <h3 className="text-white font-bold text-lg mb-5 flex items-center gap-2">
            <i className="fa-solid fa-font text-[#c8102e]" />
            Choose your text preferences
          </h3>
          <div className="space-y-4">
            {[
              { label: "Text size", value: textSize, setter: setTextSize, options: ["Standard", "Large", "Extra Large"] },
              { label: "Font", value: font, setter: setFont, options: ["Standard", "Arial", "Verdana"] },
              { label: "Letter spacing", value: letterSpacing, setter: setLetterSpacing, options: ["Standard", "Wide"] },
            ].map((setting) => (
              <div key={setting.label} className="flex flex-col sm:flex-row sm:items-center gap-3">
                <label className="text-gray-300 text-sm font-medium w-36 shrink-0">{setting.label}</label>
                <select
                  value={setting.value}
                  onChange={(e) => setting.setter(e.target.value)}
                  className="bg-[#13132a] border border-white/20 text-white text-sm rounded-lg px-3 py-2 outline-none focus:border-[#c8102e] transition-colors cursor-pointer"
                >
                  {setting.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Colour Settings */}
        <div className="bg-[#1e1e35] border border-white/10 rounded-2xl p-6 mb-6">
          <h3 className="text-white font-bold text-lg mb-5 flex items-center gap-2">
            <i className="fa-solid fa-palette text-[#c8102e]" />
            Choose your colour preferences
          </h3>
          <div className="flex flex-wrap gap-3">
            {COLOUR_THEMES.map((t) => (
              <button
                key={t.key}
                onClick={() => setSelectedTheme(t.key)}
                className={`px-5 py-3 rounded-lg text-sm font-bold border-2 transition-all ${
                  selectedTheme === t.key
                    ? "border-[#c8102e] ring-2 ring-[#c8102e]/40"
                    : "border-white/20 hover:border-white/40"
                }`}
                style={{ backgroundColor: t.bg, color: t.text }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          <button className="bg-white/10 border border-white/20 text-white text-sm font-bold px-6 py-2 rounded-lg hover:bg-white/20 transition-colors">
            Preview
          </button>
          <button
            onClick={() => { setTextSize("Standard"); setFont("Standard"); setLetterSpacing("Standard"); setSelectedTheme("standard"); setSavedSettings(false); }}
            className="bg-white/10 border border-white/20 text-white text-sm font-bold px-6 py-2 rounded-lg hover:bg-white/20 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={() => setSavedSettings(true)}
            className="bg-[#c8102e] text-white text-sm font-bold px-6 py-2 rounded-lg hover:bg-[#a00d26] transition-colors flex items-center gap-2"
          >
            {savedSettings && <i className="fa-solid fa-check" />}
            Use these settings
          </button>
        </div>

        {savedSettings && (
          <div className="bg-green-900/30 border border-green-500/40 text-green-300 text-sm rounded-xl px-5 py-3 mb-6 flex items-center gap-2">
            <i className="fa-solid fa-check-circle" />
            Your settings have been saved!
          </div>
        )}

        {/* Preview */}
        <div className="border border-white/10 rounded-2xl overflow-hidden">
          <div className="bg-[#1e1e35] px-6 py-4 border-b border-white/10">
            <h2 className="text-white font-bold flex items-center gap-2">
              <i className="fa-solid fa-eye text-[#c8102e]" />
              Preview
            </h2>
          </div>
          <div style={previewStyle} className="p-6 transition-all duration-300">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-3">
                <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Etiam vestibulum velit eu nunc. Nullam adipiscing condimentum augue.</p>
                <p>Praesent tellus velit, ultricies sed, ornare eu, consectetuer sit amet, felis. Sed mollis vestibulum mauris. Nunc a tortor vitae nibh faucibus interdum.</p>
                <p>Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Fusce vitae eros. Cras interdum.</p>
              </div>
              <div className="w-full md:w-48 shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80"
                  alt="Preview"
                  className="rounded-lg w-full object-cover"
                />
              </div>
            </div>
            <p className="mt-4 text-xs opacity-70 border-t border-current/20 pt-4">
              Please note, in order to remember your preferences as you navigate through the site, a cookie will be set.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ROOT APP ────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage />;
      case "about": return <AboutPage setPage={setPage} />;
      case "contact": return <ContactPage />;
      case "accessibility": return <AccessibilityPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />
      <Header currentPage={page} setPage={setPage} />
      <main className="flex-1">{renderPage()}</main>
      <Footer setPage={setPage} />
    </div>
  );
}
