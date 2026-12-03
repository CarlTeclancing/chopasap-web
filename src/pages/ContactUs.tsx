import { Link } from "react-router";
import { ArrowUpRight, MessageCircle, Phone, ShieldCheck } from "lucide-react";

const supportNumber = "+237 671 286 999";
const whatsappUrl = "https://wa.me/237671286999";

const ContactUs = () => (
  <main className="min-h-[65vh] bg-[#FFF9ED] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
    <div className="mx-auto max-w-5xl">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F06000]">We’re here to help</span>
        <h1 className="mt-3 text-4xl font-black text-[#2D0050] sm:text-5xl">Talk to ChopASAP support.</h1>
        <p className="mt-5 text-lg leading-8 text-[#2D0050]/70">
          For help with an order or your account, contact us directly. If your
          message is about an order, include its reference number.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-3xl bg-[#2D0050] p-7 text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#3c0c60] sm:p-9"
        >
          <div className="flex items-start justify-between">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#F06000]"><MessageCircle size={26} /></div>
            <ArrowUpRight className="text-white/60 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
          </div>
          <h2 className="mt-8 text-2xl font-extrabold">Message us on WhatsApp</h2>
          <p className="mt-2 text-white/70">Reach our support team at {supportNumber}.</p>
        </a>

        <a
          href="tel:+237671286999"
          className="group rounded-3xl border border-[#2D0050]/10 bg-white p-7 text-[#2D0050] shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-9"
        >
          <div className="flex items-start justify-between">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#F06000]/10 text-[#F06000]"><Phone size={26} /></div>
            <ArrowUpRight className="text-[#2D0050]/35 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F06000]" />
          </div>
          <h2 className="mt-8 text-2xl font-extrabold">Call support</h2>
          <p className="mt-2 text-[#2D0050]/65">{supportNumber}</p>
        </a>
      </div>

      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#F06000]/20 bg-[#F06000]/5 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 shrink-0 text-[#F06000]" size={21} />
          <p className="text-sm leading-6 text-[#2D0050]/75">
            Need to remove your account? Review the request steps on our account deletion page.
          </p>
        </div>
        <Link to="/account-deletion" className="shrink-0 font-bold text-[#2D0050] underline decoration-[#F06000] underline-offset-4">
          Account deletion
        </Link>
      </div>
    </div>
  </main>
);

export default ContactUs;
