import { useEffect, useRef, type ReactNode } from "react";
import {
  ArrowRight,
  Circle,
  MapPin,
  Search,
  ShoppingBag,
} from "lucide-react";
import { COLORS } from "../constants/constants";

const orderUrl = "https://www.app.chopasap.com";

const RevealOnScroll = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={`home-reveal ${className}`}>
      {children}
    </div>
  );
};

const HomeExperienceSections = () => (
  <>
    <RevealOnScroll>
      <section className="bg-[#FFF9ED] px-4 py-16 sm:py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p
              className="mb-3 text-sm font-bold uppercase tracking-[0.18em]"
              style={{ color: COLORS.brown }}
            >
              Good food, close by
            </p>
            <h2 className="text-3xl font-bold leading-tight text-[#2D0050] sm:text-4xl lg:text-5xl">
              Find a meal you’ll look forward to.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
              Browse nearby kitchens, explore their menus, and order the meals
              you love with ChopASAP.
            </p>

            <ul className="mt-7 space-y-4">
              {[
                { icon: MapPin, text: "Discover restaurants around you" },
                { icon: Search, text: "Find meals from local kitchens" },
                { icon: ShoppingBag, text: "Place your order in a few taps" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-[#2D0050]">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full"
                    style={{
                      backgroundColor: `${COLORS.brown}18`,
                      color: COLORS.brown,
                    }}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="font-medium">{text}</span>
                </li>
              ))}
            </ul>

            <a
              href={orderUrl}
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 font-bold text-white transition-colors hover:bg-[#F06000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F06000]"
              style={{ backgroundColor: COLORS.red }}
            >
              Explore meals <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="home-image-frame mx-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white p-2 shadow-xl">
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet="/images/favorite-meals.jpg"
              />
              <source
                media="(min-width: 768px)"
                srcSet="/images/app-ordering-banner.jpg"
              />
              <img
                src="/images/order-meals.jpg"
                alt="ChopASAP customers browsing local meals and placing an order"
                className="h-full max-h-[38rem] w-full rounded-2xl object-contain"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
        </div>
      </section>
    </RevealOnScroll>

    <RevealOnScroll>
      <section className="bg-white px-4 py-16 sm:py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="home-image-frame order-2 overflow-hidden rounded-3xl bg-[#FFF9ED] p-2 shadow-xl md:order-1">
            <picture>
              <source
                media="(min-width: 768px)"
                srcSet="/images/signup-steps.jpg"
              />
              <img
                src="/images/meals-delivered.jpg"
                alt="ChopASAP app screens for browsing nearby meals and ordering delivery"
                className="w-full rounded-2xl object-contain"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>

          <div className="order-1 md:order-2">
            <p
              className="mb-3 text-sm font-bold uppercase tracking-[0.18em]"
              style={{ color: COLORS.brown }}
            >
              Simple from the start
            </p>
            <h2 className="text-3xl font-bold leading-tight text-[#2D0050] sm:text-4xl lg:text-5xl">
              From sign-up to supper in a few steps.
            </h2>
            <ol className="mt-8 space-y-6">
              {[
                {
                  title: "Create your account",
                  detail: "Get set up with the details needed to place an order.",
                },
                {
                  title: "Search nearby",
                  detail: "See meals and restaurants available around you.",
                },
                {
                  title: "Choose and order",
                  detail: "Pick your meal and follow the order as it progresses.",
                },
              ].map(({ title, detail }, index) => (
                <li key={title} className="flex gap-4">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold text-white"
                    style={{ backgroundColor: COLORS.red }}
                  >
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-[#2D0050]">{title}</h3>
                    <p className="mt-1 leading-6 text-slate-600">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </RevealOnScroll>

    <RevealOnScroll>
      <section
        className="px-4 py-16 text-white sm:py-20 md:py-24"
        style={{ backgroundColor: COLORS.red }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-orange-300">
              Stay in the loop
            </p>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Know where your order is.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
              Check the latest order status in the app, from restaurant
              confirmation through delivery.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              {["Received", "Preparing", "On the way", "Delivered"].map(
                (status) => (
                  <div
                    key={status}
                    className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-3 text-sm font-medium"
                  >
                    <Circle
                      size={17}
                      className="shrink-0 text-orange-300"
                      aria-hidden="true"
                    />
                    {status}
                  </div>
                ),
              )}
            </div>

            <a
              href={orderUrl}
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#2D0050] transition-colors hover:bg-orange-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Order online <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="home-image-frame mx-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white p-2 shadow-2xl">
            <picture>
              <source
                media="(min-width: 768px)"
                srcSet="/images/ordering-journey.jpg"
              />
              <img
                src="/images/order-tracking.jpg"
                alt="ChopASAP order history and delivery progress screens"
                className="mx-auto max-h-[42rem] w-full rounded-2xl object-contain"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
        </div>
      </section>
    </RevealOnScroll>

    <RevealOnScroll>
      <section className="bg-[#FFF9ED] px-4 py-14 sm:py-16">
        <div
          className="mx-auto flex max-w-7xl flex-col items-center gap-6 rounded-3xl px-6 py-8 text-center text-white shadow-xl sm:flex-row sm:justify-between sm:px-10 sm:text-left"
          style={{ backgroundColor: COLORS.red }}
        >
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <img
              src="/images/app-icon.jpg"
              alt=""
              aria-hidden="true"
              className="h-16 w-16 rounded-2xl object-cover shadow-md"
              loading="lazy"
              decoding="async"
            />
            <div>
              <p className="text-xl font-bold sm:text-2xl">
                Good food is just a few taps away.
              </p>
              <p className="mt-1 text-sm text-white/75 sm:text-base">
                Browse meals and order online with ChopASAP.
              </p>
            </div>
          </div>
          <a
            href={orderUrl}
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full px-6 py-3 font-bold text-white transition-colors hover:bg-white hover:text-[#2D0050] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            style={{ backgroundColor: COLORS.brown }}
          >
            Start an order <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </RevealOnScroll>
  </>
);

export default HomeExperienceSections;
