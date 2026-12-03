import FAQSection from "../components/FAQSection";
import { COLORS, SOCIAL_LINKS } from "../constants/constants";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <div
      className="flex flex-col gap-2 items-center"
      style={{ backgroundColor: COLORS.red }}
    >
      {/* FAQ Section */}
      <div className="container w-11/12 relative flex items-center justify-center mb-96">
        <FAQSection />
      </div>

      {/* Chowdeck-style Footer Section */}
      <section className="w-full text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <div className="grid gap-10 md:gap-8 md:grid-cols-[1.2fr_1fr_1fr_1fr] border-t border-neutral-800 pt-10">
            <div className="flex flex-col gap-6">
              <div className="flex items-center">
                <img
                  src="/chopasap-logo.png"
                  alt="ChopASAP"
                  className="h-32 w-32 rounded-xl bg-white object-contain"
                />
              </div>
            </div>

            <div className="space-y-4 border-l border-neutral-800 pl-6">
              <p className="text-sm tracking-[0.2em] text-neutral-500 font-semibold">
                COMPANY
              </p>
              <ul className="space-y-3 text-sm md:text-base text-neutral-200">
                <li>Customers</li>
                <li>Vendors</li>
                <li>Riders</li>
                <li>Storefront</li>
                <li>Documentation</li>
                <li>About</li>
                <li>Careers</li>
                <li>FAQs</li>
                <li>Blog</li>
              </ul>
            </div>

            <div className="space-y-4 border-l border-neutral-800 pl-6">
              <p className="text-sm tracking-[0.2em] text-neutral-500 font-semibold">
                CUISINES NEAR YOU
              </p>
              <ul className="space-y-3 text-sm md:text-base text-neutral-200">
                <li>Pasta near me</li>
                <li>Rice near me</li>
                <li>Fast food near me</li>
                <li>Asian food in Yaounde</li>
                <li>African food in Yaounde</li>
                <li>Breakfast menu in Yaounde</li>
                <li>Fitfam stores in Yaounde</li>
                <li>American food in Yaounde</li>
                <li>Pastries in Yaounde</li>
              </ul>
            </div>

            <div className="space-y-4 border-l border-neutral-800 pl-6">
              <p className="text-sm tracking-[0.2em] text-neutral-500 font-semibold">
                POPULAR
              </p>
              <ul className="space-y-3 text-sm md:text-base text-neutral-200">
                <li>Food delivery</li>
                <li>Dovv</li>
                <li>Marko fufu</li>
                <li>Correct Chop</li>
                <li>TopNotch Aroma</li>
                <li>Milies Restaurant</li>
                <li>Mama's Kitchen</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border border-neutral-800 rounded-xl overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-neutral-800">
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-6 hover:bg-neutral-900 transition-colors"
              >
                <Twitter className="w-5 h-5 text-sky-400" />
                <span className="font-semibold">Twitter</span>
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-6 hover:bg-neutral-900 transition-colors"
              >
                <Instagram className="w-5 h-5 text-pink-400" />
                <span className="font-semibold">Instagram</span>
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-6 hover:bg-neutral-900 transition-colors"
              >
                <Facebook className="w-5 h-5 text-violet-400" />
                <span className="font-semibold">Facebook</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-6 hover:bg-neutral-900 transition-colors"
              >
                <Linkedin className="w-5 h-5 text-orange-400" />
                <span className="font-semibold">LinkedIn</span>
              </a>
            </div>
          </div>

          <nav
            aria-label="Legal information"
            className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-300"
          >
            <Link className="hover:text-white" to="/privacy-policy">
              Privacy policy
            </Link>
            <Link className="hover:text-white" to="/terms">
              Terms & conditions
            </Link>
            <Link className="hover:text-white" to="/account-deletion">
              Account deletion
            </Link>
          </nav>

          <p className="text-center text-sm text-neutral-500 mt-8">
            © All Rights Reserved. 2026, ChopaSap Logistics Inc.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Footer;
