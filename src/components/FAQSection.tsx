import { Link } from "react-router";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "Browse the available meals, add your choices to the cart, and follow the checkout steps. Your order remains pending until it is confirmed by the restaurant.",
  },
  {
    question: "How do I pay?",
    answer:
      "The app does not currently collect payment through an in-app payment gateway. The restaurant will confirm the available payment arrangements directly with you.",
  },
  {
    question: "Can I change or cancel an order?",
    answer:
      "Contact the restaurant or ChopASAP support as soon as possible and include your order reference. Whether an order can be changed depends on its preparation and delivery status.",
  },
  {
    question: "Where can I read about rewards?",
    answer:
      "Open the Rewards section in your profile in the app to see current points, monthly order progress, and the redemption conditions that apply to your account.",
  },
  {
    question: "How do I request account deletion?",
    answer: (
      <>
        Send a request through WhatsApp support or use the{" "}
        <Link className="font-semibold underline" to="/account-deletion">
          account deletion page
        </Link>
        . We may ask you to verify that you own the account.
      </>
    ),
  },
];

const FAQSection = () => (
  <section id="faqs" className="scroll-mt-24 rounded-3xl bg-white p-6 text-[#2D0050] shadow-xl shadow-black/10 sm:p-10">
    <div className="mb-7 max-w-2xl">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F06000]">
        Need a hand?
      </span>
      <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Frequently asked questions</h2>
      <p className="mt-3 leading-7 text-[#2D0050]/65">
        Helpful answers about ordering, payment, rewards, and your account.
      </p>
    </div>
    <div className="divide-y divide-[#2D0050]/10">
      {faqs.map((faq) => (
        <details key={faq.question} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
            {faq.question}
            <ChevronDown className="shrink-0 text-[#F06000] transition-transform group-open:rotate-180" size={20} />
          </summary>
          <p className="max-w-3xl pr-8 pt-3 leading-7 text-[#2D0050]/70">{faq.answer}</p>
        </details>
      ))}
    </div>
  </section>
);

export default FAQSection;
