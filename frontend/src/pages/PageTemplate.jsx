import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronRight,
  FileText,
  Handshake,
  Headphones,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/Layout/SiteHeader.jsx";
import Footer from "../components/Home/Footer.jsx";
import "./premium-pages.css";

const legalPages = {
  "privacy-policy": {
    eyebrow: "Privacy & Trust",
    title: "Privacy Policy",
    intro: "This policy explains how Amazing Namaste Foundation collects, uses and safeguards information shared through its digital platforms.",
    icon: ShieldCheck,
    sections: [
      {
        id: "information-we-collect",
        title: "Information we collect",
        copy: [
          "We may collect information that you voluntarily provide through contact forms, nomination forms, registrations, subscriptions or direct correspondence. This may include your name, email address, phone number, organisation and the details included in your message or submission.",
          "We may also receive basic technical information such as browser type, device information and usage data required to operate and improve the website.",
        ],
      },
      {
        id: "how-we-use-information",
        title: "How we use information",
        copy: [
          "Information is used to respond to enquiries, administer nominations and participation, communicate relevant updates, improve our platforms and protect the integrity of ANF initiatives.",
          "We do not use personal information for purposes that are unrelated to the reason it was provided without appropriate notice or consent.",
        ],
      },
      {
        id: "sharing-and-disclosure",
        title: "Sharing and disclosure",
        copy: [
          "Information may be shared with authorised team members, service providers or evaluation partners only where necessary to deliver the relevant service or initiative. We do not sell personal information.",
          "We may disclose information when required by law, to protect legal rights or to prevent misuse of our platforms.",
        ],
      },
      {
        id: "security-and-retention",
        title: "Security and retention",
        copy: [
          "We use reasonable administrative and technical safeguards designed to protect information from unauthorised access, alteration, loss or disclosure.",
          "Information is retained only for as long as reasonably necessary for the stated purpose, record-keeping obligations or applicable legal requirements.",
        ],
      },
      {
        id: "your-choices",
        title: "Your choices",
        copy: [
          "You may request access, correction or deletion of personal information held by ANF, subject to legal and operational requirements. You may also opt out of non-essential communications at any time.",
        ],
      },
      {
        id: "policy-updates",
        title: "Policy updates",
        copy: [
          "This policy may be updated as our services, practices or legal obligations evolve. The latest version published on this page will apply from its stated effective date.",
        ],
      },
    ],
  },
  "terms-of-use": {
    eyebrow: "Platform Guidelines",
    title: "Terms & Conditions",
    intro: "These terms set out the conditions for accessing Amazing Namaste Foundation websites, content, forms and digital services.",
    icon: FileText,
    sections: [
      {
        id: "acceptance",
        title: "Acceptance of terms",
        copy: [
          "By accessing or using an ANF digital platform, you agree to these terms and to all applicable laws. If you do not agree, please discontinue use of the platform.",
        ],
      },
      {
        id: "permitted-use",
        title: "Permitted use",
        copy: [
          "You may use the platform for lawful, personal and informational purposes. You must not interfere with its operation, attempt unauthorised access, submit misleading information or use its content in a manner that harms ANF, its communities or third parties.",
        ],
      },
      {
        id: "content-rights",
        title: "Content and intellectual property",
        copy: [
          "Unless otherwise stated, the website design, text, photographs, graphics, marks and other materials are owned by or licensed to Amazing Namaste Foundation. They may not be reproduced, modified or commercially distributed without prior written permission.",
        ],
      },
      {
        id: "submissions",
        title: "Nominations and submissions",
        copy: [
          "Information submitted through nomination, registration or contact forms must be accurate and provided with appropriate authority or consent. Supporting materials must not infringe another person's privacy, copyright or other rights.",
          "Submitting a nomination does not guarantee selection, recognition or participation. Entries may be reviewed for eligibility, completeness and compliance with the applicable criteria.",
        ],
      },
      {
        id: "external-services",
        title: "External links and services",
        copy: [
          "Our platforms may link to third-party websites or services. ANF is not responsible for their availability, content, security or privacy practices. Accessing them is at your discretion.",
        ],
      },
      {
        id: "availability",
        title: "Availability and liability",
        copy: [
          "We aim to keep our digital platforms accurate and available, but do not guarantee uninterrupted access or that every item of content will always be complete or current. Use of the platform is at your own discretion and risk, to the extent permitted by law.",
        ],
      },
      {
        id: "changes",
        title: "Changes to these terms",
        copy: [
          "We may revise these terms to reflect changes to our platforms, initiatives or legal requirements. Continued use after an update constitutes acceptance of the revised terms.",
        ],
      },
    ],
  },
};

const LegalPage = ({ page }) => {
  const Icon = page.icon;

  return (
    <div className="premium-info-page">
      <SiteHeader />
      <main>
        <section className="legal-hero">
          <div className="legal-hero__inner">
            <Link to="/" className="premium-back-link"><ArrowLeft /> Back to NAMASTE Awards</Link>
            <div className="legal-hero__heading">
              <div className="legal-hero__icon"><Icon aria-hidden="true" /></div>
              <div>
                <p>{page.eyebrow}</p>
                <h1>{page.title}</h1>
              </div>
            </div>
            <p className="legal-hero__intro">{page.intro}</p>
            <div className="legal-hero__meta">
              <span><BadgeCheck /> Clear and transparent</span>
              <span>Last updated: July 2026</span>
            </div>
          </div>
        </section>

        <section className="legal-layout">
          <aside className="legal-toc">
            <p>On this page</p>
            <nav aria-label={`${page.title} sections`}>
              {page.sections.map((section, index) => (
                <a href={`#${section.id}`} key={section.id}>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  <span>{section.title}</span>
                  <ChevronRight aria-hidden="true" />
                </a>
              ))}
            </nav>
            <div className="legal-toc__help">
              <Mail aria-hidden="true" />
              <strong>Need clarification?</strong>
              <span>Our team can help with questions about this policy.</span>
              <Link to="/contact">Contact us <ArrowRight /></Link>
            </div>
          </aside>

          <article className="legal-document">
            <div className="legal-document__notice">
              <ShieldCheck aria-hidden="true" />
              <p>We believe trust begins with plain language. This document is structured to help you find relevant information quickly.</p>
            </div>
            {page.sections.map((section, index) => (
              <section id={section.id} className="legal-section" key={section.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{section.title}</h2>
                  {section.copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </section>
            ))}
            <div className="legal-document__closing">
              <div>
                <p>Still have a question?</p>
                <h2>We’re here to help.</h2>
              </div>
              <Link to="/contact">Contact the ANF team <ArrowRight /></Link>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const enquiryTypes = [
  ["General enquiry", "Questions about ANF, our work or this website.", MessageSquareText],
  ["Partnerships", "Institutional, community and corporate collaborations.", Handshake],
  ["Media", "Information, assets, interviews and official comments.", Headphones],
];

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="premium-info-page contact-page">
      <SiteHeader />
      <main>
        <section className="contact-hero">
          <div className="contact-hero__copy">
            <Link to="/" className="premium-back-link premium-back-link--light"><ArrowLeft /> Back to NAMASTE Awards</Link>
            <p className="contact-hero__eyebrow">Contact Amazing Namaste Foundation</p>
            <h1>Let’s start a meaningful conversation.</h1>
            <p className="contact-hero__intro">Whether you have a question, partnership idea or media enquiry, share the context and we’ll help route it to the right team.</p>
            <div className="contact-hero__assurance">
              <ShieldCheck aria-hidden="true" />
              <span>Your information is handled responsibly and used only to respond to your enquiry.</span>
            </div>
            <div className="contact-details">
              <a href="tel:+918011090092">
                <Phone aria-hidden="true" />
                <span>
                  <small>Call us</small>
                  <strong>+91 80110 90092</strong>
                </span>
              </a>
              <div>
                <MapPin aria-hidden="true" />
                <span>
                  <small>Visit us</small>
                  <strong>1-C, Sunrise Apartments, Panjabari,<br />Guwahati, Assam- 761037</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="contact-panel">
            {submitted ? (
              <div className="contact-success">
                <div><Check aria-hidden="true" /></div>
                <p>Message received</p>
                <h2>Thank you for reaching out.</h2>
                <span>Your enquiry has been recorded in this form.</span>
                <button type="button" onClick={() => setSubmitted(false)}>Send another message</button>
              </div>
            ) : (
              <>
                <div className="contact-panel__heading">
                  <div>
                    <p>Send an enquiry</p>
                    <h2>How can we help?</h2>
                  </div>
                  <Mail aria-hidden="true" />
                </div>
                <form
                  className="premium-contact-form"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <label>
                    <span>Full name</span>
                    <input name="name" type="text" autoComplete="name" placeholder="Enter your name" required />
                  </label>
                  <label>
                    <span>Email address</span>
                    <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                  </label>
                  <label>
                    <span>Phone number <small>Optional</small></span>
                    <input name="phone" type="tel" autoComplete="tel" placeholder="+91" />
                  </label>
                  <label>
                    <span>Enquiry type</span>
                    <select name="enquiryType" defaultValue="" required>
                      <option value="" disabled>Select a topic</option>
                      {enquiryTypes.map(([title]) => <option value={title} key={title}>{title}</option>)}
                    </select>
                  </label>
                  <label className="premium-contact-form__message">
                    <span>How can we help?</span>
                    <textarea name="message" rows="5" placeholder="Share a little context so we can direct your enquiry correctly." required />
                  </label>
                  <label className="premium-contact-form__consent">
                    <input type="checkbox" required />
                    <span>I agree to the <Link to="/privacy-policy">Privacy Policy</Link> and consent to being contacted about this enquiry.</span>
                  </label>
                  <button type="submit">Send message <ArrowRight /></button>
                </form>
              </>
            )}
          </div>
        </section>

        <section className="contact-options">
          <div className="contact-options__heading">
            <p>Direct your enquiry</p>
            <h2>Choose the conversation that fits.</h2>
          </div>
          <div className="contact-options__grid">
            {enquiryTypes.map(([title, copy, Component], index) => (
              <article key={title}>
                <div>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Component aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-trust">
          <Building2 aria-hidden="true" />
          <p>Amazing Namaste Foundation</p>
          <h2>One Nation. One People. One Culture.</h2>
          <Link to="/">Return to NAMASTE Awards <ArrowRight /></Link>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const PageTemplate = ({ type, slug }) => {
  if (type === "contact") return <ContactPage />;
  return <LegalPage page={legalPages[slug]} />;
};

export default PageTemplate;
