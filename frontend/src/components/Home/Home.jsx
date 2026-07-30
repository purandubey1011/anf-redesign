import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Award, CalendarDays, ChevronLeft, ChevronRight, Flag, Menu, Pause, Play, ShieldCheck, UsersRound, X } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "./Footer.jsx";
import ParallaxBackgrounds from "./ParallaxBackgrounds.jsx";
import StateOrnament from "./StateOrnament.jsx";
import "./premium-home.css";
import "./namaste-hero.css";
import "./programs-natural.css";
import "./section-backgrounds.css";
import "../Layout/brand.css";
import { anfPhotos, lakshyaPhotos, namastePhotos, newPhotos, wowPhotos } from "../../data/sitePhotos.js";
import { partnerLogos } from "../../data/partnerLogos.js";
import { stateElements } from "../../data/stateElements.js";
import { stateMapProfiles } from "../../data/stateMapProfiles.js";
import anfLogo from "../../assets/brand/anf-logo.png";
import namasteAwardsLogo from "../../assets/brand/namaste-awards-colour-logo.png";
import namasteSamvaadLogo from "../../assets/photos/namaste-samvaad-logo.png";
import spiritOfNortheast from "../../assets/photos/spirit-of-northeast.png";
import newCardCycling from "../../assets/photos/new-card-cycling.png";
import guinnessWorldRecordLogo from "../../../Photos/Guiness World Record Logo.png";

const slides = [
  { image: namastePhotos.nagaland, state: "Nagaland" },
  { image: namastePhotos.arunachalPradesh, state: "Arunachal Pradesh" },
  { image: namastePhotos.manipur, state: "Manipur" },
  { image: namastePhotos.meghalaya, state: "Meghalaya" },
  { image: namastePhotos.mizoram, state: "Mizoram" },
  { image: namastePhotos.assam, state: "Assam" },
  { image: namastePhotos.sikkim, state: "Sikkim" },
  { image: namastePhotos.tripura, state: "Tripura" },
];

const programs = [
  { number: "01", title: "North East on Wheels (NEW)", href: "https://northeastonwheels.com", image: newCardCycling, description: "An experiential expedition platform connecting participants with the landscapes, cultures and communities of Northeast India.", cta: "Explore NEW" },
  { number: "02", title: "Women on Wheels (WOW)", href: "https://womenonwheels.com", image: wowPhotos.hero, description: "Celebrating women’s leadership and confidence through journeys that inspire dialogue and cultural exchange.", cta: "Discover WOW" },
  { number: "03", title: "Lakshya", href: "/media-centre", image: guinnessWorldRecordLogo, logo: true, description: "A Guinness World Record citizen initiative demonstrating the power of collective action and national unity.", cta: "Read the Story" },
  { number: "04", title: "Namaste Samvaad", href: "/namaste-samvaad", image: namasteSamvaadLogo, logo: true, description: "A digital platform creating meaningful conversations around culture, leadership and community.", cta: "Watch Episodes" },
  { number: "05", title: "Namaste Awards", href: "/namaste-awards", image: namasteAwardsLogo, logo: true, description: "Recognising exceptional contributions to society, culture, sustainability and nation building.", cta: "Learn More" },
];

const stories = [
  { title: "Riding Through Arunachal: More Than a Journey", category: "Expedition diary", image: newPhotos.riders },
  { title: "Women Leading Change, One Expedition at a Time", category: "Community voices", image: wowPhotos.community },
  { title: "Conversations That Build Understanding", category: "Namaste Samvaad", image: anfPhotos.communityDance },
];

const northeastStateMotifs = [
  stateElements.arunachalPradesh,
  stateElements.assam,
  stateElements.manipur,
  stateElements.meghalaya,
  stateElements.mizoram,
  stateElements.nagaland,
  stateElements.sikkim,
  stateElements.tripura,
];

// Replace the placeholder values with the latest audited ANF figures before launch.
const impactMetrics = [
  { label: "States Connected", value: 8, pad: 2 },
  { label: "Communities Engaged", value: "—" },
  { label: "Expeditions Completed", value: "—" },
  { label: "Participants", value: "—" },
  { label: "Institutional Partnerships", value: "—" },
  { label: "Strategic Collaborations", value: "—" },
  { label: "National Recognitions", value: "—" },
  { label: "Reports Published", value: "—" },
];

const ImpactCounter = ({ value, pad = 1 }) => {
  const counterRef = useRef(null);

  useEffect(() => {
    const counter = counterRef.current;
    if (!counter) return undefined;
    const finalValue = String(value).padStart(pad, "0");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      counter.textContent = finalValue;
      return undefined;
    }

    let frame = 0;
    let running = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        running = false;
        window.cancelAnimationFrame(frame);
        counter.textContent = String(0).padStart(pad, "0");
        return;
      }
      if (running) return;
      running = true;
      const startedAt = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - startedAt) / 1250, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = String(Math.round(value * eased)).padStart(pad, "0");
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }, { threshold: .65 });

    observer.observe(counter);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [pad, value]);

  return <strong ref={counterRef} className="impact-number" aria-label={String(value)}>00</strong>;
};

const updates = [
  { type: "Latest expedition", title: "A new road into shared understanding", image: newPhotos.welcome },
  { type: "Latest event", title: "Communities meet in fellowship", image: anfPhotos.communityGathering },
  { type: "Namaste Samvaad", title: "Voices shaping the Northeast", image: namastePhotos.meghalaya },
  { type: "Latest publication", title: "Field notes from the journey", image: anfPhotos.landscape },
  { type: "Latest partnership", title: "Building impact, together", image: lakshyaPhotos.gathering },
];

const PartnerCard = ({ logo, index }) => (
  <article className="partner-logo-card">
    <img src={logo} alt={`ANF partner logo ${index + 1}`} loading="lazy" />
  </article>
);

const Home = () => {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [playing]);

  const move = (direction) => setActive((value) => (value + direction + slides.length) % slides.length);

  return (
    <div className="premium-home">
      <ParallaxBackgrounds />
      <a href="#main-content" className="premium-skip-link">Skip to main content</a>
      <header className="premium-nav">
        <Link to="/" className="premium-brand" aria-label="Amazing Namaste Foundation home" data-anf-nav-logo>
          <img className="anf-brand-logo" src={anfLogo} alt="Amazing Namaste Foundation" width="1077" height="379" />
        </Link>
        <nav aria-label="Primary navigation">
          <a href="#culture">Culture</a>
          <a href="#programs">Programs</a>
          <a href="#stories">Stories</a>
          <a href="#legacy">Legacy</a>
        </nav>
        <Link to="/contact" className="premium-nav-cta">Contact us <ArrowRight size={16} /></Link>
        <button className="premium-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
        {menuOpen && <nav className="premium-mobile-menu"><a href="#culture" onClick={() => setMenuOpen(false)}>Culture</a><a href="#programs" onClick={() => setMenuOpen(false)}>Programs</a><a href="#stories" onClick={() => setMenuOpen(false)}>Stories</a><a href="#legacy" onClick={() => setMenuOpen(false)}>Legacy</a><Link to="/contact">Contact us</Link></nav>}
      </header>

      <main id="main-content">
        <section className="premium-hero">
          <div className="premium-hero-media">
            {slides.map((slide, index) => <img key={slide.image} src={slide.image} alt={`${slide.state}, Northeast India`} className={index === active ? "active" : ""} />)}
            <div className="premium-hero-shade" />
          </div>
          <div key={active} className="premium-hero-copy">
            <p className="premium-kicker">NAMASTE · Northeast India</p>
            <h1 className="premium-hero-state-title">Meet <em>{slides[active].state}.</em></h1>
            <p className="premium-hero-description">NAMASTE celebrates the people, landscapes and living traditions of {slides[active].state}.</p>
            <a href="#mission" className="premium-pill premium-pill-light">Discover ANF <ArrowRight size={18} /></a>
          </div>
          <div className="premium-hero-controls">
            <span>0{active + 1}</span><div className="premium-progress"><i key={active} /></div><span>0{slides.length}</span>
            <button onClick={() => move(-1)} aria-label="Previous slide"><ChevronLeft /></button>
            <button onClick={() => move(1)} aria-label="Next slide"><ChevronRight /></button>
            <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>{playing ? <Pause size={17} /> : <Play size={17} />}</button>
          </div>
          <a href="#mission" className="premium-scroll-cue">Scroll to discover <ArrowDown size={17} /></a>
        </section>

        <section id="mission" className="premium-intro anf-parallax-section">
          <div className="premium-section-label"><span>01</span><p>Our purpose</p></div>
          <div className="premium-intro-copy">
            <p className="premium-kicker">Understanding begins with experience.</p>
            <h2>Building bridges through <em>shared experiences.</em></h2>
            <div className="premium-intro-bottom">
              <div><p>Through journeys, conversations, community engagement and collaborative initiatives, we create opportunities to experience Northeast India beyond geography—to appreciate its heritage, celebrate its diversity and build lasting relationships with its people.</p><p>Guided by our credo, <strong>“One Nation. One People. One Culture.”</strong>, ANF promotes awareness, integration and community empowerment through participation and dialogue.</p></div>
              <Link to="/contact" className="premium-text-link">Discover our purpose <ArrowRight size={17} /></Link>
            </div>
          </div>
        </section>

        <section className="premium-manifesto">
          <div className="premium-manifesto-image"><img src={spiritOfNortheast} alt="Traditional dancer performing in Northeast Indian attire" /></div>
          <div className="premium-manifesto-copy">
            <p className="premium-kicker">The spirit of the Northeast</p>
            <h2>Not a destination.<br/><em>A perspective.</em></h2>
            <p>Eight states. Hundreds of communities. Thousands of years of living culture. We invite India to encounter the Northeast with openness, humility and wonder.</p>
            <div className="premium-signature">Amazing Namaste</div>
          </div>
        </section>

        <section id="culture" className="institution-culture">
          <StateOrnament image={stateElements.manipur} state="Manipur" placement="culture" />
          <div className="institution-heading">
            <p className="premium-kicker">The ANF culture</p>
            <h2>Belonging is something<br/>we <em>practice.</em></h2>
          </div>
          <div className="culture-principles">
            <article><ShieldCheck /><span>01</span><h3>Serve with discipline</h3><p>Preparation, punctuality and responsibility are how we honour every community and every journey.</p></article>
            <article><UsersRound /><span>02</span><h3>Learn in fellowship</h3><p>We listen before we speak, participate before we lead and grow through shared experience.</p></article>
            <article><Flag /><span>03</span><h3>Carry the purpose</h3><p>Every member becomes a steward of connection—representing ANF through conduct, care and courage.</p></article>
          </div>
        </section>

        <section id="programs" className="premium-programs">
          <StateOrnament image={stateElements.meghalaya} state="Meghalaya" placement="programs" />
          <div className="premium-section-head">
            <div><p className="premium-kicker">Featured initiatives</p><h2>Creating impact through<br/><em>purposeful initiatives.</em></h2></div>
            <p>Every ANF initiative creates meaningful experiences that connect people, celebrate culture and encourage active participation.</p>
          </div>
          <div className="premium-program-grid">
            {programs.map((program) => {
              const Card = program.href.startsWith("http") ? "a" : Link;
              return (
                <Card
                  href={program.href.startsWith("http") ? program.href : undefined}
                  to={!program.href.startsWith("http") ? program.href : undefined}
                  key={program.title}
                  className="premium-program-card"
                >
                  <div className={`premium-program-image${program.logo ? " premium-program-image--logo" : ""}`}><img src={program.image} alt={program.logo ? `${program.title} logo` : ""} loading="lazy"/><span>Initiative {program.number}</span></div>
                  <div className="premium-program-meta"><span>{program.number}</span><h3>{program.title}</h3><ArrowRight /></div>
                  <p className="premium-program-description">{program.description}</p>
                  <span className="premium-program-link">{program.cta} <ArrowRight size={16}/></span>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="journey-map-section" aria-labelledby="journey-map-title">
          <header className="journey-map-heading">
            <div>
              <p className="premium-kicker">Explore Northeast India</p>
              <h2 id="journey-map-title">Eight states.<br/><em>Infinite stories.</em></h2>
            </div>
            <div className="journey-map-intro">
              <p>Northeast India is a region of extraordinary landscapes, vibrant cultures and inspiring communities. Discover the traditions, artistry and living heritage that give every state its distinct identity.</p>
              <a href="https://northeastonwheels.com" className="premium-text-link">Journey through the Northeast <ArrowRight size={17}/></a>
            </div>
          </header>
          <div className="cultural-tapestry" aria-label="The eight states of Northeast India">
            <span className="cultural-tapestry__map" aria-hidden="true" />
            {stateMapProfiles.map((state, index) => (
              <article className="tapestry-state" key={state.name}>
                <span className="tapestry-state__number">0{index + 1}</span>
                <div className="tapestry-state__copy">
                  <h3>{state.name}</h3>
                  {state.lines.map((line) => <p key={line}>{line}</p>)}
                </div>
                <img className="tapestry-state__motif" src={northeastStateMotifs[index]} alt="" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section id="stories" className="field-stories-section">
          <div className="editorial-section-head"><div><p className="premium-kicker">Stories from the field</p><h2>Stories that inspire <em>connections.</em></h2></div><p>Behind every journey is a story. Discover experiences from participants, community members, changemakers and partners across Northeast India.</p></div>
          <div className="field-story-grid">{stories.map((story, index) => <article className="field-story-card" key={story.title}><div><img src={story.image} alt="" loading="lazy"/><span>0{index + 1}</span></div><p>{story.category}</p><h3>{story.title}</h3><Link to="/media-centre" aria-label={`Read ${story.title}`}>Read story <ArrowRight size={16}/></Link></article>)}</div>
          <Link to="/media-centre" className="premium-pill">Read more stories <ArrowRight size={18}/></Link>
        </section>

        <section className="join-journey-section">
          <div><p className="premium-kicker">Join the journey</p><h2>Be part of<br/><em>the story.</em></h2></div>
          <div><p>Whether you are an individual, institution, volunteer or organisation, there are many ways to contribute to ANF’s mission of creating awareness, integration and empowerment.</p><p>Together, we can build stronger connections, celebrate diversity and create opportunities that inspire lasting impact.</p><div className="dual-cta"><Link to="/volunteer-with-us" className="premium-pill">Get involved <ArrowRight size={18}/></Link><Link to="/partner-with-us" className="premium-text-link">Partner with ANF <ArrowRight size={17}/></Link></div></div>
        </section>

        <section className="premium-impact">
          <StateOrnament image={stateElements.sikkim} state="Sikkim" placement="impact" />
          <div className="premium-impact-top"><div><p className="premium-kicker">Impact at a glance</p><h2>Impact beyond <em>numbers.</em></h2></div><p>Our work is measured not only by milestones achieved, but by the relationships built, communities engaged and experiences shared.</p></div>
          <div className="premium-stat-grid impact-stat-grid">{impactMetrics.map((metric, index) => <div key={metric.label}><span className="impact-index">0{index + 1}</span>{typeof metric.value === "number" ? <ImpactCounter value={metric.value} pad={metric.pad} /> : <strong className="impact-number">{metric.value}</strong>}<span className="impact-label">{metric.label}</span></div>)}</div>
          <p className="impact-footnote">* Actual figures to be updated from the latest ANF records before launch.</p>
        </section>

        <section className="partner-marquee-section" aria-labelledby="partner-heading">
          <StateOrnament image={stateElements.tripura} state="Tripura" placement="partners" />
          <div className="partner-marquee-head"><div><p className="premium-kicker">Our partners</p><h2 id="partner-heading">Collaborating for<br/><em>greater impact.</em></h2></div><div><p>Meaningful change is built through collaboration. ANF works alongside institutions, community groups and partners who share our vision for Northeast India.</p><Link to="/partner-with-us" className="premium-text-link">View all partnerships <ArrowRight size={17}/></Link></div></div>
          <div className="partner-logo-grid" aria-label="ANF partner logos">{partnerLogos.map((logo, index) => <PartnerCard key={logo} logo={logo} index={index} />)}</div>
        </section>

        <section className="latest-updates-section">
          <div className="editorial-section-head"><div><p className="premium-kicker">Latest updates</p><h2>What’s happening<br/><em>at ANF.</em></h2></div><p>New journeys, conversations, publications and partnerships from across the ANF community.</p></div>
          <div className="updates-grid">{updates.map((update) => <article className="update-card" key={update.type}><img src={update.image} alt="" loading="lazy"/><p>{update.type}</p><h3>{update.title}</h3><Link to="/media-centre">View update <ArrowRight size={15}/></Link></article>)}</div>
          <Link to="/media-centre" className="premium-pill">View all updates <ArrowRight size={18}/></Link>
        </section>

        <section id="legacy" className="institution-legacy">
          <StateOrnament image={stateElements.arunachalPradesh} state="Arunachal Pradesh" placement="legacy" />
          <div className="legacy-top"><p className="premium-kicker">Built beyond a lifetime</p><h2>Traditions become culture.<br/>Culture becomes <em>legacy.</em></h2></div>
          <div className="legacy-line" />
          <div className="legacy-grid">
            <article><CalendarDays /><p className="legacy-year">Every year</p><h3>The journeys return</h3><p>Each new cohort enters a tradition shaped by those who came before.</p></article>
            <article><Award /><p className="legacy-year">For a lifetime</p><h3>Membership endures</h3><p>ANF alumni remain connected through service, mentorship and shared responsibility.</p></article>
            <article><Flag /><p className="legacy-year">For generations</p><h3>The purpose continues</h3><p>A stronger, more integrated India—built one honest relationship at a time.</p></article>
          </div>
        </section>

        <section className="premium-final-cta">
          <StateOrnament image={stateElements.assam} state="Assam" placement="final" />
          <p className="premium-kicker">Join the journey</p>
          <h2>Be part of the story.</h2>
          <p>Help build stronger connections, celebrate diversity and inspire lasting impact.</p>
          <div className="dual-cta"><Link to="/volunteer-with-us" className="premium-pill">Get involved <ArrowRight size={18}/></Link><Link to="/partner-with-us" className="premium-pill premium-pill-light">Partner with ANF <ArrowRight size={18}/></Link></div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
