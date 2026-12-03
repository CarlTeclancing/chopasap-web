import { Link } from "react-router";
import { Instagram } from "lucide-react";
import FAQSection from "../components/FAQSection";
import { SOCIAL_LINKS } from "../constants/constants";

const Footer = () => (
  <footer className="bg-[#2D0050] text-white">
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
      <div className="mb-16">
        <FAQSection />
      </div>

      <div className="grid gap-10 border-t border-white/15 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label="ChopASAP home">
            <img
              src="/chopasap-logo.png"
              alt="ChopASAP"
              className="mb-4 h-20 w-48 rounded-2xl bg-white object-contain p-2"
            />
          </Link>
          <p className="max-w-sm text-sm leading-6 text-white/70">
            Good food, made easy. Discover meals and place an order with
            ChopASAP.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/55">
            Explore
          </h2>
          <ul className="space-y-3 text-sm text-white/80">
            <li><Link className="hover:text-[#F7B955]" to="/services">How it works</Link></li>
            <li><Link className="hover:text-[#F7B955]" to="/blog">Stories</Link></li>
            <li><Link className="hover:text-[#F7B955]" to="/contact">Contact support</Link></li>
            <li><a className="hover:text-[#F7B955]" href="https://www.app.chopasap.com">Order online</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/55">
            Help & policies
          </h2>
          <ul className="space-y-3 text-sm text-white/80">
            <li><Link className="hover:text-[#F7B955]" to="/privacy-policy">Privacy policy</Link></li>
            <li><Link className="hover:text-[#F7B955]" to="/terms">Terms & conditions</Link></li>
            <li><Link className="hover:text-[#F7B955]" to="/account-deletion">Account deletion</Link></li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} ChopASAP. All rights reserved.</span>
        <a
          href={SOCIAL_LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 hover:text-[#F7B955]"
        >
          <Instagram size={17} /> Instagram
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
