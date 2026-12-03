import { Link } from "react-router";
import {
  ArrowRight,
  Eye,
  MapPin,
  Search,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { APP_STORE_LINKS } from "../constants/constants";

const Home = () => (
  <main>
    <section className="relative overflow-hidden bg-[#FFF9ED]">
      <div className="pointer-events-none absolute -right-36 -top-32 h-96 w-96 rounded-full bg-[#F06000]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-[-6rem] h-96 w-96 rounded-full bg-[#2D0050]/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F06000]/20 bg-white/80 px-4 py-2 text-sm font-bold text-[#2D0050]">
            <Sparkles size={16} className="text-[#F06000]" />
            Good food, made easy
          </span>
          <h1 className="mt-6 max-w-2xl text-5xl font-black leading-[1.05] tracking-tight text-[#2D0050] sm:text-6xl lg:text-7xl">
            Your next favorite meal is{" "}
            <span className="text-[#F06000]">closer.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#2D0050]/70">
            Discover meals on the ChopASAP menu, place your order, and follow
            its progress from one easy place.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={APP_STORE_LINKS.web}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2D0050] px-7 py-4 font-bold text-white shadow-lg shadow-[#2D0050]/15 transition hover:-translate-y-0.5 hover:bg-[#F06000]"
            >
              Order online <ArrowRight size={18} />
            </a>
            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-full border border-[#2D0050]/15 bg-white px-7 py-4 font-bold text-[#2D0050] transition hover:border-[#F06000] hover:text-[#F06000]"
            >
              Explore how it works
            </Link>
          </div>
          <p className="mt-4 text-sm text-[#2D0050]/55">
            Available meals and delivery options depend on your location.
          </p>
        </div>

        <div className="animate-fade-up-delay-1">
          <div className="relative mx-auto max-w-lg rounded-[2rem] bg-[#2D0050] p-3 shadow-2xl shadow-[#2D0050]/20">
            <div className="absolute -right-5 -top-5 grid h-16 w-16 place-items-center rounded-2xl bg-[#F06000] text-white shadow-lg">
              <UtensilsCrossed size={27} />
            </div>
            <div className="rounded-[1.5rem] bg-[#FFF9ED] p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <img src="/chopasap-logo.png" alt="ChopASAP" className="h-14 w-32 object-contain object-left" />
                <span className="rounded-full bg-[#F06000]/10 px-3 py-1.5 text-xs font-bold text-[#F06000]">MEALS</span>
              </div>
              <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3 text-[#2D0050]/45">
                  <Search size={18} />
                  <span className="text-sm">What are you craving?</span>
                </div>
              </div>
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F06000]">Made for you</span>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#2D0050]">Find something delicious</h2>
                </div>
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#2D0050] text-white">
                  <ShoppingBag size={19} />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-gradient-to-br from-[#F06000]/15 to-white p-4">
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[#F06000] text-white"><UtensilsCrossed size={21} /></div>
                  <p className="font-bold text-[#2D0050]">Browse meals</p>
                  <p className="mt-1 text-xs text-[#2D0050]/60">Explore the menu</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-[#2D0050]/10 to-white p-4">
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[#2D0050] text-white"><MapPin size={21} /></div>
                  <p className="font-bold text-[#2D0050]">Follow orders</p>
                  <p className="mt-1 text-xs text-[#2D0050]/60">Stay up to date</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#2D0050]/10 bg-white px-4 py-3 text-sm text-[#2D0050]/65">
                <Eye size={16} className="text-[#F06000]" />
                Discover what customers are enjoying
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F06000]">Simple from start to finish</span>
          <h2 className="mt-3 text-3xl font-black text-[#2D0050] sm:text-4xl">A better way to get to your meal</h2>
          <p className="mt-4 leading-7 text-[#2D0050]/65">Find a meal, make it yours, and keep track of the order in one place.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { icon: Search, title: "Explore the menu", text: "Browse the meals currently available on ChopASAP." },
            { icon: ShoppingBag, title: "Order with ease", text: "Choose your meals and review the order details before checkout." },
            { icon: MapPin, title: "Keep in the loop", text: "See order updates and delivery progress as they become available." },
          ].map(({ icon: Icon, title, text }, index) => (
            <article key={title} className="rounded-3xl border border-[#2D0050]/10 bg-[#FFF9ED] p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <div className={`mb-5 grid h-12 w-12 place-items-center rounded-2xl ${index === 1 ? "bg-[#F06000]" : "bg-[#2D0050]"} text-white`}>
                <Icon size={23} />
              </div>
              <h3 className="text-xl font-extrabold text-[#2D0050]">{title}</h3>
              <p className="mt-2 leading-7 text-[#2D0050]/65">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 overflow-hidden rounded-[2rem] bg-[#2D0050] px-7 py-10 text-white sm:px-12 sm:py-14 md:flex-row md:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F7B955]">Ready when you are</span>
          <h2 className="mt-3 max-w-2xl text-3xl font-black sm:text-4xl">See what’s on the menu today.</h2>
          <p className="mt-3 max-w-xl leading-7 text-white/70">Open ChopASAP to explore available meals and start your order.</p>
        </div>
        <a
          href={APP_STORE_LINKS.web}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F06000] px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#2D0050]"
        >
          Order online <ArrowRight size={18} />
        </a>
      </div>
    </section>
  </main>
);

export default Home;
