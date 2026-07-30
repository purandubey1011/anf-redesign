import { Fragment } from "react";
import { Link } from "react-router-dom";
import anfLogo from "../../assets/brand/anf-logo.png";
import "../Layout/brand.css";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

const socialLinks = [
  { label: "X", icon: FaXTwitter, href: "https://x.com/amazing_namaste/" },
  { label: "Facebook", icon: FaFacebookF, href: "https://www.facebook.com/AmazingNamastE/" },
  { label: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/amazing_namaste/" },
];

const primaryLinks = [
  ["Programs & Initiatives", "/#programs"],
];
const secondaryLinks = [
  ["Media Centre", "/media-centre"],
  ["Contact", "/contact"],
  ["Namaste Samvaad", "/namaste-samvaad"],
  ["Namaste Awards", "/namaste-awards"],
];
const legalLinks = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms of Use", "/terms-of-use"],
  ["Reporting Concerns", "/reporting-concerns"],
  ["Partner With Us", "/partner-with-us"],
  ["Volunteer With Us", "/volunteer-with-us"],
];

const FooterLinkRow = ({ links, muted = false }) => (
  <div className="flex flex-wrap items-center gap-y-[2.8vh]">
    {links.map(([label, href], index) => (
      <Fragment key={label}>
        <Link
          to={href}
          className={`border-b pb-[0.5vh] leading-none ${
            muted
              ? "border-[#d9e6df] text-[#d9e6df]"
              : "border-white text-white"
          }`}
        >
          {label}
        </Link>
        {index < links.length - 1 && (
          <span className={`mx-[0.8vw] ${muted ? "text-[#d9e6df]" : "text-white"}`}>
            -
          </span>
        )}
      </Fragment>
    ))}
  </div>
);

const Footer = ({ showAmazingNamasteLink = false }) => {
  const pageLinks = showAmazingNamasteLink
    ? [["Amazing Namaste", "/"], ...secondaryLinks]
    : secondaryLinks;

  return (
    <footer id="footer" className="min-h-[90vh] bg-[#050505] py-[13vh] text-white">
      <div className="mx-auto flex w-[88vw] flex-col gap-[8vh] lg:w-[77.2vw] lg:flex-row lg:gap-0">
        <div className="w-full lg:w-[33vw]">
          <Link
            to="/"
            className="footer-brand-mark"
            aria-label="Amazing Namaste Foundation home"
          >
            <img className="anf-brand-logo" src={anfLogo} alt="Amazing Namaste Foundation" />
          </Link>
          <p className="footer-brand-credo">“One Nation. One People. One Culture.”</p>
        </div>

        <div className="flex w-full flex-col lg:w-[44.2vw]">
          <div className="flex flex-col justify-between gap-[5vh] sm:flex-row">
            <p className="w-full text-[4.4vw] font-medium leading-[1.5] sm:w-[48%] sm:text-[2.5vw] lg:w-[20vw] lg:text-[1.05vw] [font-family:Source_Serif_4,Georgia,serif]">
              We are a not-for-profit platform connecting India through stories, journeys, conversations and shared experiences.
            </p>

            <div className="flex w-[64vw] flex-wrap content-start gap-x-[3vw] gap-y-[2.5vh] sm:w-[36vw] sm:gap-x-[1.8vw] lg:w-[15vw] lg:gap-x-[1.05vw]">
              {socialLinks.map(({ label, icon: Component, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-[10vw] items-center justify-center rounded-full border border-white sm:size-[5vw] lg:size-[2.1vw]"
                >
                  <Component className="size-[4.5vw] sm:size-[2.2vw] lg:size-[0.95vw]" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Primary footer navigation" className="mt-[6.5vh] text-[4.2vw] font-medium sm:text-[2.3vw] lg:text-[1.05vw] [font-family:Source_Serif_4,Georgia,serif]">
            <FooterLinkRow links={primaryLinks} />
          </nav>

          <div className="mt-[5.75vh] border-t border-[#2b2b2b]" />

          <nav aria-label="Footer navigation" className="mt-[5.9vh] text-[4.1vw] font-medium sm:text-[2.2vw] lg:text-[1vw] [font-family:Source_Serif_4,Georgia,serif]">
            <FooterLinkRow links={pageLinks.slice(0, 5)} />
            <div className="mt-[3vh]"><FooterLinkRow links={pageLinks.slice(5)} /></div>
          </nav>

          <nav aria-label="Legal navigation" className="mt-[3.75vh] text-[3.7vw] font-light sm:text-[1.95vw] lg:text-[0.9vw] [font-family:Source_Serif_4,Georgia,serif]">
            <FooterLinkRow links={legalLinks.slice(0, 3)} muted />
            <div className="mt-[3.5vh]"><FooterLinkRow links={legalLinks.slice(3)} muted /></div>
          </nav>

          <p className="mt-[2vh] text-[3.5vw] font-light text-[#d9e6df] sm:text-[1.85vw] lg:text-[0.82vw] [font-family:Source_Serif_4,Georgia,serif]">
            Copyright 2026 Amazing Namaste Foundation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
