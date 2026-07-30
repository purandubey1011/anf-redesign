import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarDays,
  ChevronDown,
  Check,
  Eye,
  FileUp,
  FileCheck2,
  Landmark,
  Quote,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  UserRoundCheck,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/Layout/SiteHeader.jsx";
import Footer from "../components/Home/Footer.jsx";
import anfLogo from "../assets/brand/anf-logo.png";
import awardsWhiteLogo from "../assets/brand/namaste-awards-white-logo.png";
import awardTrophy from "../assets/photos/namaste-award-trophy.png";
import sujoyPortrait from "../../Photos/Namaste-Awards-Jury/Dr. Sujoy Lal Thaosen, IPS (Retd.).png";
import delinaPortrait from "../../Photos/Namaste-Awards-Jury/Adv. Delina Khongdup Raimaw.png";
import rosyPortrait from "../../Photos/Namaste-Awards-Jury/Rosy Taba Gongo.png";
import taraPortrait from "../../Photos/Namaste-Awards-Jury/Tara Doddihal.png";
import sunilPortrait from "../../Photos/Namaste-Awards-Jury/Sunil Kumar Basumatary.png";
import "./namaste-awards.css";

const trustItems = [
  [ShieldCheck, "Independent Jury"],
  [Award, "5 Award Categories"],
  [Scale, "Transparent Evaluation"],
  [Landmark, "National Recognition"],
];

const awardCategories = [
  "NAMASTE Award for Public Service, Governance & Policy Advocacy",
  "NAMASTE Award for Entrepreneurship & Start-ups",
  "NAMASTE Award for Sustainability & Environment",
  "NAMASTE Award for Preservation of Culture",
  "NAMASTE Lifetime Achievement Award (Conferred by the Jury in consultation with the Organisers.)",
];

const objectives = [
  "Recognise outstanding contributions towards the holistic development of North East India.",
  "Celebrate innovation, leadership and impactful initiatives across diverse sectors.",
  "Showcase best practices that can be replicated for wider social benefit.",
  "Promote awareness of the region's rich talent, culture and entrepreneurial spirit.",
  "Build a credible platform that inspires positive change and national recognition.",
];

const evaluationCriteria = [
  ["Innovation and originality", "Measures originality, creativity and fresh thinking."],
  ["Leadership and vision", "Evaluates strategic direction and the ability to inspire change."],
  ["Measurable social or economic impact", "Assesses real-world outcomes and long-term value."],
  ["Sustainability", "Considers lasting value, responsible practice and future resilience."],
  ["Strategic thinking", "Reviews the clarity, relevance and strength of the approach."],
  ["Operational excellence", "Examines execution quality, effectiveness and consistency."],
  ["Integrity and ethics", "Assesses accountability, fairness and ethical conduct."],
  ["Technology adoption", "Considers the purposeful use of technology to improve outcomes."],
  ["Community participation", "Reviews meaningful engagement and shared ownership."],
  ["Long-term contribution and outcomes", "Recognises sustained commitment and enduring results."],
];

const nominationSteps = [
  "Select the most appropriate award category.",
  "Complete the online nomination form with details of the nominee and the initiative.",
  "Upload supporting documents, photographs, videos or relevant evidence.",
  "Submit the nomination before the closing date.",
  "Receive confirmation of successful submission.",
];

const evaluationSteps = [
  ["Administrative Review", "The ANF team reviews every submission to verify eligibility, completeness, and category alignment before forwarding eligible nominations to the Jury."],
  ["Independent Jury Evaluation", "Each eligible nomination is independently assessed by members of the Jury against the published evaluation criteria."],
  ["Shortlisting", "Scores are consolidated to prepare the shortlist for each award category."],
  ["Jury Deliberation", "The Jury collectively reviews shortlisted nominations and finalizes the award recipients through a confidential evaluation process."],
  ["Announcement of Winners", "Award recipients are recognized at the NAMASTE Awards 2026 Ceremony."],
];

const importantDates = [
  ["August 2026", "Nominations Open"],
  ["22 August 2026", "Nomination Deadline"],
  ["Second Week of September 2026", "Jury Evaluation"],
  ["First Week of October 2026", "Shortlist Announcement"],
  ["14 November 2026", "Award Ceremony"],
];

const commitments = [
  [ShieldCheck, "Ethical"],
  [Eye, "Transparent"],
  [Scale, "Fair"],
  [FileCheck2, "Confidential"],
];

const juryMembers = [
  {
    name: "Dr. Sujoy Lal Thaosen, IPS (Retd.)",
    designation: "Former Director General, CRPF; Former Director General (Additional Charge), BSF; Former Director General (Additional Charge), SSB; Former SPG Officer.",
    profile: "Former Director General, CRPF with leadership roles across major national security organisations. Brings governance, public administration and institutional leadership experience.",
    expertise: ["Governance", "Public Administration", "Leadership"],
    caption: "We are delighted to welcome Dr. Sujoy Lal Thaosen, IPS (Retd.) as a Jury Member for the NAMASTE Awards 2026. Their experience in governance, public administration and leadership reinforces our commitment to an ethical, transparent and credible awards process.",
    portrait: sujoyPortrait,
  },
  {
    name: "Adv. Delina Khongdup Raimaw",
    designation: "Former Member, National Commission for Women; Advocate and Public Policy Professional.",
    profile: "Former Member, National Commission for Women and advocate with experience in law, public policy and women's rights.",
    expertise: ["Law", "Public Policy", "Gender Equity"],
    caption: "We are delighted to welcome Adv. Delina Khongdup Raimaw as a Jury Member for the NAMASTE Awards 2026. Their experience in law, public policy and gender equity reinforces our commitment to an ethical, transparent and credible awards process.",
    portrait: delinaPortrait,
  },
  {
    name: "Rosy Taba Gongo",
    designation: "Member, Arunachal Pradesh Public Service Commission.",
    profile: "Member, Arunachal Pradesh Public Service Commission with experience in public administration and transparent institutional processes.",
    expertise: ["Governance", "Public Service"],
    caption: "We are delighted to welcome Rosy Taba Gongo as a Jury Member for the NAMASTE Awards 2026. Their experience in governance and public service reinforces our commitment to an ethical, transparent and credible awards process.",
    portrait: rosyPortrait,
  },
  {
    name: "Tara Doddihal",
    designation: "Marketing Consultant and Brand Strategist.",
    profile: "Marketing consultant bringing expertise in branding, communications and strategic marketing.",
    expertise: ["Branding", "Marketing"],
    caption: "We are delighted to welcome Tara Doddihal as a Jury Member for the NAMASTE Awards 2026. Their experience in branding and marketing reinforces our commitment to an ethical, transparent and credible awards process.",
    portrait: taraPortrait,
  },
  {
    name: "Sunil Kumar Basumatary",
    designation: "Former Regional Coordinator, National Service Scheme (NSS), North East.",
    profile: "Former Regional Coordinator, NSS North East, recognized for youth engagement and community mobilisation.",
    expertise: ["Youth Development", "Community Leadership"],
    caption: "We are delighted to welcome Sunil Kumar Basumatary as a Jury Member for the NAMASTE Awards 2026. Their experience in youth development and community leadership reinforces our commitment to an ethical, transparent and credible awards process.",
    portrait: sunilPortrait,
  },
];

const Reveal = ({ children, className = "", delay = 0, ...props }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.16 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.8, 0.24, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

const SectionIntro = ({ index, title, children }) => (
  <div className="awards-section-intro">
    <span>{index}</span>
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  </div>
);

const AwardsName = () => <span className="awards-name">NAMASTE Awards 2026</span>;
const HighlightAwardsName = ({ children }) => children.split("NAMASTE Awards 2026").map((part, index, parts) => (
  <span key={`${part}-${index}`}>
    {part}
    {index < parts.length - 1 && <AwardsName />}
  </span>
));

const NamasteAwards = () => {
  const reduceMotion = useReducedMotion();
  const [activeJuror, setActiveJuror] = useState(0);
  const [nominationOpen, setNominationOpen] = useState(false);
  const [nominationType, setNominationType] = useState("self");
  const [nominationSubmitted, setNominationSubmitted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [categoryError, setCategoryError] = useState(false);

  const openNomination = () => {
    setNominationSubmitted(false);
    setSelectedCategory("");
    setCategoryOpen(false);
    setCategoryError(false);
    setNominationOpen(true);
  };

  useEffect(() => {
    const handleOpenNomination = () => {
      setNominationSubmitted(false);
      setSelectedCategory("");
      setCategoryOpen(false);
      setCategoryError(false);
      setNominationOpen(true);
    };
    window.addEventListener("open-nomination-modal", handleOpenNomination);
    return () => window.removeEventListener("open-nomination-modal", handleOpenNomination);
  }, []);

  useEffect(() => {
    if (!nominationOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setNominationOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [nominationOpen]);

  return (
    <div className="page-shell awards-page">
      <SiteHeader />
      <main>
        <section
          className="awards-hero awards-hero--original"
          id="OriginalHero"
          data-section-name="OriginalHero"
          aria-labelledby="original-awards-title"
          hidden
        >
          <div className="awards-hero__glow" aria-hidden="true" />
          <div className="awards-hero__people" aria-hidden="true">
            {[1, 2, 3, 4].map((person) => (
              <div className="awards-hero__person" style={{ "--person-index": person }} key={person}>
                <div><Users /></div>
                <strong>Portrait</strong>
                <span>Placeholder</span>
                <small>North East India</small>
              </div>
            ))}
          </div>
          <motion.div
            className="awards-hero__copy"
            initial={reduceMotion ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 0.8, 0.24, 1] }}
          >
            <p className="awards-kicker"><AwardsName /></p>
            <h1 id="original-awards-title">Celebrating the Changemakers of North East India</h1>
            <div className="awards-hero__actions">
              <button type="button" className="awards-button awards-button--gold" onClick={openNomination}>
                Nominate <ArrowRight size={18} />
              </button>
              <a href="#categories" className="awards-button awards-button--ghost">
                Explore Categories <ArrowDown size={18} />
              </a>
            </div>
          </motion.div>
        </section>

        <section
          className="awards-hero awards-hero--new"
          id="NewHero"
          data-section-name="NewHero"
          aria-labelledby="awards-title"
        >
          <div className="awards-hero__glow" aria-hidden="true" />
          <motion.div
            className="awards-hero__copy"
            initial={reduceMotion ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 0.8, 0.24, 1] }}
          >
            <div className="awards-hero__logo-stage">
              <span className="awards-hero__logo-orbit" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <img
                className="awards-hero__logo"
                src={awardsWhiteLogo}
                alt="NAMASTE Awards"
              />
            </div>
            <p className="awards-kicker"><AwardsName /></p>
            <h1 id="awards-title">Celebrating the Changemakers of North East India</h1>
            <div className="awards-hero__actions">
              <button type="button" className="awards-button awards-button--gold" onClick={openNomination}>
                Nominate <ArrowRight size={18} />
              </button>
              <a href="#categories" className="awards-button awards-button--ghost">
                Explore Categories <ArrowDown size={18} />
              </a>
            </div>
          </motion.div>
        </section>

        <section className="awards-trust" aria-label="Awards overview">
          {trustItems.map(([Component, label], index) => (
            <Reveal className="awards-trust__item" delay={index * 0.07} key={label}>
              <Component aria-hidden="true" />
              <span>{label}</span>
            </Reveal>
          ))}
        </section>

        <section className="awards-section awards-about awards-about--without-award" id="aboutWithoutAward">
          <Reveal>
            <SectionIntro index="01" title={<>About <AwardsName /></>}>
              <div className="awards-editorial-copy">
                <p>The <AwardsName /> is the flagship annual recognition initiative of the Amazing Namaste Foundation (ANF), established to honour individuals and organisations making exceptional contributions to the development of North East India.</p>
                <p>The Awards recognise outstanding work across governance, entrepreneurship, sustainability, culture and social impact, celebrating those whose vision, innovation and commitment are creating meaningful change in the region.</p>
                <p>Beyond recognition, the Awards aim to document inspiring journeys, encourage knowledge sharing and showcase successful models that can inspire future generations. By bringing these stories to a national platform, the <AwardsName /> seek to strengthen the visibility of North East India and celebrate the people shaping its future.</p>
              </div>
            </SectionIntro>
          </Reveal>
        </section>

        <section className="awards-section awards-about awards-about--with-award" id="aboutWithAward" hidden>
          <Reveal>
            <SectionIntro index="01" title={<>About <AwardsName /></>}>
              <div className="awards-editorial-copy">
                <p>The <AwardsName /> is the flagship annual recognition initiative of the Amazing Namaste Foundation (ANF), established to honour individuals and organisations making exceptional contributions to the development of North East India.</p>
                <p>The Awards recognise outstanding work across governance, entrepreneurship, sustainability, culture and social impact, celebrating those whose vision, innovation and commitment are creating meaningful change in the region.</p>
                <p>Beyond recognition, the Awards aim to document inspiring journeys, encourage knowledge sharing and showcase successful models that can inspire future generations. By bringing these stories to a national platform, the <AwardsName /> seek to strengthen the visibility of North East India and celebrate the people shaping its future.</p>
              </div>
            </SectionIntro>
          </Reveal>
          <Reveal className="awards-about__mark">
            <img src={awardTrophy} alt="NAMASTE Awards 2026 trophy" loading="lazy" />
          </Reveal>
        </section>

        <section className="awards-section awards-objectives">
          <Reveal>
            <SectionIntro index="02" title="Our Objectives" />
          </Reveal>
          <div className="awards-objectives__visual">
            {objectives.map((objective, index) => (
              <Reveal className="awards-objective-card" delay={index * 0.08} key={objective}>
                <span>0{index + 1}</span>
                <p>{objective}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="awards-section awards-categories" id="categories">
          <Reveal>
            <SectionIntro index="03" title="Award Categories">
              <p>The inaugural edition of the <AwardsName /> will recognise excellence in the following categories:</p>
            </SectionIntro>
          </Reveal>
          <div className="awards-category-grid">
            {awardCategories.map((category, index) => (
              <Reveal className="awards-category-card" delay={index * 0.06} key={category}>
                <Award aria-hidden="true" />
                <h3>{category}</h3>
                <ArrowRight aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="awards-section awards-nomination" id="nomination-criteria">
          <Reveal>
            <SectionIntro index="04" title="Nomination Criteria & Process" />
          </Reveal>
          <div className="awards-nomination__grid">
            <Reveal className="awards-copy-panel">
              <p className="awards-label">Who Can Be Nominated?</p>
              <p>The Awards are open to individuals, organisations and institutions whose work has made a significant contribution to North East India. Nominations may be submitted by the nominee or by a third party, subject to verification and consent where applicable.</p>
            </Reveal>
            <Reveal className="awards-copy-panel" delay={0.08}>
              <p className="awards-label">Eligibility</p>
              <p>Nominees should demonstrate meaningful achievements in one or more of the recognised award categories through measurable impact, innovation, leadership and sustained contribution.</p>
              <ul className="awards-highlights">
                <li><Check /> A nomination may be submitted in a maximum of two categories.</li>
                <li><Check /> Projects and initiatives should relate to work undertaken from April 2021 onwards, except for the Lifetime Achievement Award.</li>
              </ul>
            </Reveal>
            <Reveal className="awards-nomination__photo" delay={0.16}>
              <span className="awards-nomination__status">Nomination Status</span>
              <div className="awards-nomination__silhouette" aria-hidden="true">
                <UserRoundCheck />
              </div>
              <strong>Nominated</strong>
              <small>NAMASTE Awards 2026</small>
            </Reveal>
          </div>
        </section>

        <section className="awards-evaluation">
          <div className="awards-evaluation__inner">
            <Reveal className="awards-evaluation__heading">
              <p className="awards-kicker">05 / Judging Framework</p>
              <h2>Evaluation Criteria</h2>
              <p>Every nomination is assessed through a structured and transparent evaluation framework. Each submission is reviewed independently against clearly defined criteria to ensure fairness, credibility and consistency.</p>
            </Reveal>

            <div className="awards-evaluation__layout">
              <div className="awards-matrix">
                {evaluationCriteria.map(([criterion, description], index) => (
                  <motion.article
                    className="awards-matrix__row"
                    initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: index * 0.055, ease: [0.22, 0.8, 0.24, 1] }}
                    key={criterion}
                  >
                    <motion.span
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.72 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.35, delay: 0.12 + index * 0.055 }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </motion.span>
                    <div>
                      <h3>{criterion}</h3>
                      <i aria-hidden="true" />
                      <p>{description}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            <motion.div
              className="awards-supporting-copy"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.65, delay: 0.18 }}
            >
              <FileUp aria-hidden="true" />
              <p>Supporting documents, photographs, videos and relevant evidence are encouraged to strengthen the nomination.</p>
            </motion.div>
          </div>
        </section>

        <section className="awards-section awards-process" id="nomination-process">
          <Reveal>
            <SectionIntro index="06" title="Nomination Process" />
          </Reveal>
          <div className="awards-process__timeline">
            {nominationSteps.map((step, index) => (
              <Reveal className="awards-step" delay={index * 0.08} key={step}>
                <span>Step {index + 1}</span>
                <p>{step}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="awards-section awards-review">
          <Reveal>
            <SectionIntro index="07" title="Evaluation Process">
              <p>To ensure a transparent and credible selection process, every nomination follows a structured evaluation journey.</p>
            </SectionIntro>
          </Reveal>
          <div className="awards-process__timeline awards-review__timeline">
            {evaluationSteps.map(([step, copy], index) => (
              <Reveal className="awards-step awards-review__step" delay={index * 0.07} key={step}>
                <span>Step {index + 1}</span>
                <div>
                  <h3>{step}</h3>
                  <p><HighlightAwardsName>{copy}</HighlightAwardsName></p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="awards-section awards-dates" id="important-dates">
          <Reveal>
            <SectionIntro index="08" title="Important Dates" />
          </Reveal>
          <div className="awards-dates__list">
            {importantDates.map(([date, milestone], index) => (
              <Reveal className="awards-date" delay={index * 0.06} key={date}>
                <CalendarDays aria-hidden="true" />
                <time>{date}</time>
                <h3>{milestone}</h3>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="awards-section awards-jury" id="jury">
          <Reveal>
            <SectionIntro index="09" title="Meet the Jury">
              <p>Guided by Experience. Driven by Integrity.</p>
              <div className="awards-editorial-copy">
                <p>The credibility of the <AwardsName /> rests on an independent Jury comprising distinguished leaders from public service, governance, law, education, business and community development.</p>
                <p>Every nomination is evaluated solely on merit through a transparent, ethical and confidential process. Sponsors and external stakeholders have no role in selecting award recipients.</p>
                <p>The Jury brings together decades of experience across administration, policymaking, leadership, social development and strategic management, ensuring that every nomination receives fair and informed consideration.</p>
              </div>
            </SectionIntro>
          </Reveal>
          <div className="awards-jury__stage">
            <div className="awards-jury-feature" id="active-juror-panel" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  className="awards-jury-feature__portrait"
                  key={juryMembers[activeJuror].name}
                  initial={reduceMotion ? false : { opacity: 0, clipPath: "inset(0 0 12% 0)", scale: 1.02 }}
                  animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)", scale: 1 }}
                  exit={{ opacity: 0, clipPath: "inset(12% 0 0 0)", scale: .985 }}
                  transition={{ duration: reduceMotion ? 0 : 0.52, ease: [0.22, 0.8, 0.24, 1] }}
                >
                  <img src={juryMembers[activeJuror].portrait} alt={juryMembers[activeJuror].name} />
                  <span>{String(activeJuror + 1).padStart(2, "0")} / 05</span>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  className="awards-jury-feature__profile"
                  key={`${juryMembers[activeJuror].name}-profile`}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : .12, ease: [0.22, 0.8, 0.24, 1] }}
                >
                  <p className="awards-jury-feature__eyebrow">Jury Member · NAMASTE Awards 2026</p>
                  <h3>{juryMembers[activeJuror].name}</h3>
                  <p className="awards-jury-feature__designation">{juryMembers[activeJuror].designation}</p>
                  <div className="awards-juror__detail">
                    <span>Profile</span>
                    <p>{juryMembers[activeJuror].profile}</p>
                  </div>
                  <div className="awards-juror__detail">
                    <span>Expertise</span>
                    <div className="awards-juror__tags">
                      {juryMembers[activeJuror].expertise.map((item) => <b key={item}>{item}</b>)}
                    </div>
                  </div>
                  <blockquote className="awards-juror__quote">
                    <Quote aria-hidden="true" />
                    <div>
                      <p><HighlightAwardsName>{juryMembers[activeJuror].caption}</HighlightAwardsName></p>
                    </div>
                  </blockquote>
                </motion.article>
              </AnimatePresence>
            </div>

            <nav className="awards-jury-directory" aria-label="Select a jury member">
              <p>Jury Directory</p>
              {juryMembers.map((member, index) => (
                <button
                  type="button"
                  className={activeJuror === index ? "is-active" : ""}
                  aria-pressed={activeJuror === index}
                  onClick={() => setActiveJuror(index)}
                  key={member.name}
                >
                  <img src={member.portrait} alt="" loading="lazy" />
                  <span>
                    <small>{String(index + 1).padStart(2, "0")}</small>
                    <strong>{member.name}</strong>
                  </span>
                  <ArrowRight aria-hidden="true" />
                </button>
              ))}
            </nav>
          </div>
        </section>

        <section className="awards-section awards-commitment">
          <Reveal>
            <SectionIntro index="10" title="Our Commitment">
              <p>The <AwardsName /> are founded on four guiding principles:</p>
            </SectionIntro>
          </Reveal>
          <div className="awards-commitment__grid">
            {commitments.map(([Component, label], index) => (
              <Reveal className="awards-commitment__card" delay={index * 0.07} key={label}>
                <Component aria-hidden="true" />
                <h3>{label}</h3>
              </Reveal>
            ))}
          </div>
          <Reveal className="awards-commitment__closing">
            <p>Every nomination is handled with the highest standards of integrity, ensuring that recognition is based solely on merit and meaningful impact.</p>
          </Reveal>
        </section>

        <section className="awards-final" id="nominate">
          <Reveal className="awards-final__inner">
            <img className="awards-final__logo" src={awardsWhiteLogo} alt="NAMASTE Awards 2026" loading="lazy" />
            <p className="awards-kicker"><AwardsName /></p>
            <h2>Know Someone Creating Meaningful Change?</h2>
            <p>Help bring their story to national recognition through the <AwardsName />.</p>
            <button type="button" className="awards-button awards-button--gold" onClick={openNomination}>
              Nominate Now <ArrowRight size={18} />
            </button>
          </Reveal>
        </section>

        <section className="awards-organiser" aria-labelledby="awards-organiser-title">
          <Reveal className="awards-organiser__logo">
            <img src={anfLogo} alt="Amazing Namaste Foundation" loading="lazy" />
          </Reveal>
          <Reveal className="awards-organiser__content" delay={0.08}>
            <p className="awards-label">About the Organiser</p>
            <h2 id="awards-organiser-title">Amazing Namaste Foundation</h2>
            <p>
              <strong>Amazing Namaste Foundation</strong> is a Section 8 company
              (Not For Profit) wherein many like-minded individuals from diverse
              professional backgrounds have come together to create a platform for
              showcasing mesmerising beauty, rich cultural heritage, sustainable
              lifestyle and unique biodiversity of the lesser explored region -
              North East India.
            </p>
            <p>
              <strong>&apos;One Nation One People One Culture&apos;</strong> is our
              credo. Interaction with local communities is the most important aspect
              of ANF initiatives. Awareness Integration &amp; Empowerment are the
              three tracks used to achieve its objectives.
            </p>
            <Link to="/" className="awards-organiser__link">
              Discover the Foundation <ArrowRight size={18} />
            </Link>
          </Reveal>
        </section>
      </main>
      <AnimatePresence>
        {nominationOpen && (
          <motion.div
            className="awards-nomination-modal"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setNominationOpen(false);
            }}
          >
            <motion.div
              className="awards-nomination-modal__dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="nomination-modal-title"
              initial={reduceMotion ? false : { opacity: 0, y: 28, scale: .98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: .98 }}
              transition={{ duration: reduceMotion ? 0 : .35, ease: [0.22, 0.8, 0.24, 1] }}
            >
              <button
                type="button"
                className="awards-nomination-modal__close"
                aria-label="Close nomination form"
                autoFocus
                onClick={() => setNominationOpen(false)}
              >
                <X aria-hidden="true" />
              </button>

              {nominationSubmitted ? (
                <div className="awards-nomination-modal__success">
                  <Award aria-hidden="true" />
                  <p className="awards-label">Nomination received</p>
                  <h2 id="nomination-modal-title">Thank you for recognising meaningful change.</h2>
                  <p>Your nomination details have been recorded in this form.</p>
                  <button type="button" className="awards-button awards-button--gold" onClick={() => setNominationOpen(false)}>
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <div className="awards-nomination-modal__heading">
                    <p className="awards-label">NAMASTE Awards 2026</p>
                    <h2 id="nomination-modal-title">Submit a Nomination</h2>
                    <p>Tell us about a changemaker creating meaningful impact across North East India.</p>
                  </div>

                  <div className="awards-nomination-modal__types" aria-label="Nomination type">
                    <button
                      type="button"
                      className={nominationType === "self" ? "is-active" : ""}
                      aria-pressed={nominationType === "self"}
                      onClick={() => setNominationType("self")}
                    >
                      Nominate yourself
                    </button>
                    <button
                      type="button"
                      className={nominationType === "other" ? "is-active" : ""}
                      aria-pressed={nominationType === "other"}
                      onClick={() => setNominationType("other")}
                    >
                      Nominate someone else
                    </button>
                  </div>

                  <form
                    className="awards-nomination-form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (!selectedCategory) {
                        setCategoryError(true);
                        setCategoryOpen(true);
                        return;
                      }
                      setNominationSubmitted(true);
                    }}
                  >
                    <label>
                      <span>{nominationType === "self" ? "Your name" : "Nominee name"}</span>
                      <input name="name" type="text" autoComplete="name" required />
                    </label>
                    <label>
                      <span>Email address</span>
                      <input name="email" type="email" autoComplete="email" required />
                    </label>
                    <label>
                      <span>Phone number</span>
                      <input name="phone" type="tel" autoComplete="tel" required />
                    </label>
                    <div className="awards-nomination-form__field">
                      <span>Nominate for</span>
                      <div className={`awards-category-select${categoryOpen ? " is-open" : ""}${categoryError ? " has-error" : ""}`}>
                        <button
                          type="button"
                          className="awards-category-select__trigger"
                          aria-haspopup="listbox"
                          aria-expanded={categoryOpen}
                          onClick={() => setCategoryOpen((value) => !value)}
                        >
                          <span>{selectedCategory || "Select an award category"}</span>
                          <ChevronDown aria-hidden="true" />
                        </button>
                        {categoryOpen && (
                          <motion.div
                            className="awards-category-select__menu"
                            role="listbox"
                            aria-label="Award categories"
                            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: reduceMotion ? 0 : .2 }}
                          >
                            {awardCategories.map((category, index) => (
                              <button
                                type="button"
                                role="option"
                                aria-selected={selectedCategory === category}
                                className={selectedCategory === category ? "is-selected" : ""}
                                onClick={() => {
                                  setSelectedCategory(category);
                                  setCategoryOpen(false);
                                  setCategoryError(false);
                                }}
                                key={category}
                              >
                                <small>{String(index + 1).padStart(2, "0")}</small>
                                <span>{category}</span>
                                <Check aria-hidden="true" />
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </div>
                      {categoryError && <small className="awards-category-select__error">Please select an award category.</small>}
                      <input type="hidden" name="category" value={selectedCategory} />
                    </div>
                    <label className="awards-nomination-form__upload">
                      <FileUp aria-hidden="true" />
                      <span>
                        <strong>Upload nomination Video/File</strong>
                        <small>Select a video, document or image supporting this nomination</small>
                      </span>
                      <input
                        name="nominationFile"
                        type="file"
                        accept="video/*,image/*,.pdf,.doc,.docx,.ppt,.pptx"
                        required
                      />
                    </label>
                    <label className="awards-nomination-form__consent">
                      <input name="consent" type="checkbox" required />
                      <span>
                        I have read all{" "}
                        <a
                          href="#nomination-criteria"
                          onClick={(event) => {
                            event.preventDefault();
                            setNominationOpen(false);
                            window.requestAnimationFrame(() => {
                              document.getElementById("nomination-criteria")?.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                              });
                            });
                          }}
                        >
                          nomination criteria
                        </a>{" "}
                        and agree to the{" "}
                        <Link to="/terms-of-use">terms &amp; conditions</Link>.
                      </span>
                    </label>
                    <button type="submit" className="awards-nomination-form__submit">
                      Nominate now <ArrowRight aria-hidden="true" />
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer showAmazingNamasteLink />
    </div>
  );
};

export default NamasteAwards;
