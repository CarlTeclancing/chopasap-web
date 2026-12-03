import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  MapPin,
  Search,
  UtensilsCrossed,
} from "lucide-react";
import { APP_STORE_LINKS } from "../constants/constants";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Find a meal",
    description: "Browse the current menu and choose a meal that suits you.",
  },
  {
    icon: ClipboardList,
    number: "02",
    title: "Review your order",
    description: "Add your choices, provide the details needed, and check the total.",
  },
  {
    icon: MapPin,
    number: "03",
    title: "Follow progress",
    description: "Check for order updates as the restaurant handles your request.",
  },
];

const Services = () => (
  <main>
    <section className="relative overflow-hidden bg-[#2D0050] px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
      <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#F06000]/30 blur-3xl" />
      <div className="relative mx-auto max-w-5xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/85">
          <UtensilsCrossed size={16} className="text-[#F7B955]" />
          ChopASAP ordering
        </span>
        <h1 className="mt-6 text-4xl font-black leading-tight sm:text-6xl">Good food, without the guesswork.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/70">
          Explore available meals, place an order, and keep up with its progress.
          The menu and delivery options shown depend on your location.
        </p>
        <a href={APP_STORE_LINKS.web} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F06000] px-7 py-4 font-bold transition hover:bg-white hover:text-[#2D0050]">
          Start an order <ArrowRight size={18} />
        </a>
      </div>
    </section>

    <section className="bg-[#FFF9ED] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F06000]">How it works</span>
          <h2 className="mt-3 text-3xl font-black text-[#2D0050] sm:text-4xl">Three easy steps to your order</h2>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, number, title, description }) => (
            <article key={number} className="rounded-3xl border border-[#2D0050]/10 bg-white p-7 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#2D0050] text-white"><Icon size={22} /></div>
                <span className="text-sm font-extrabold tracking-widest text-[#F06000]">{number}</span>
              </div>
              <h3 className="mt-6 text-xl font-extrabold text-[#2D0050]">{title}</h3>
              <p className="mt-2 leading-7 text-[#2D0050]/65">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F06000]">A clear checkout</span>
          <h2 className="mt-3 text-3xl font-black text-[#2D0050] sm:text-4xl">Know what to expect.</h2>
          <p className="mt-4 max-w-xl leading-7 text-[#2D0050]/65">
            Review your items, delivery details, and charges before sending an
            order request. The restaurant confirms the order and payment
            arrangements directly with you.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "See the available meals and prices.",
              "Review delivery details and the order total.",
              "Check your order status for updates.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[#2D0050]">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#F06000]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-6 text-[#2D0050]/55">
            ChopASAP does not currently collect payment through an in-app payment gateway.
          </p>
        </div>
        <div className="rounded-[2rem] bg-gradient-to-br from-[#2D0050] to-[#4a1672] p-8 text-white sm:p-10">
          <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-[#F06000]"><ClipboardList size={26} /></div>
          <h3 className="text-2xl font-extrabold">Have a question about an order?</h3>
          <p className="mt-3 leading-7 text-white/70">Keep your order reference handy and contact ChopASAP support for help.</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 font-bold text-[#F7B955] hover:text-white">
            Contact support <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>

    <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#F06000] px-7 py-10 text-white sm:px-12 sm:py-14">
        <h2 className="text-3xl font-black sm:text-4xl">Ready to explore the menu?</h2>
        <p className="mt-3 max-w-2xl leading-7 text-white/85">Open ChopASAP to see what’s available and place your order.</p>
        <a href={APP_STORE_LINKS.web} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#2D0050] transition hover:bg-[#FFF9ED]">
          Order online <ArrowRight size={18} />
        </a>
      </div>
    </section>
  </main>
);

export default Services;
