import { Link } from "react-router";
import { ArrowLeft, MessageCircle, ShieldCheck } from "lucide-react";

const AccountDeletion = () => (
  <main className="bg-[#FFF9ED] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
    <article className="mx-auto max-w-3xl rounded-[2rem] border border-[#2D0050]/10 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#2D0050]/65 transition hover:text-[#F06000]">
        <ArrowLeft size={17} /> Back to ChopASAP
      </Link>
      <div className="mt-8 grid h-14 w-14 place-items-center rounded-2xl bg-[#F06000]/10 text-[#F06000]">
        <ShieldCheck size={27} />
      </div>
      <h1 className="mt-5 text-4xl font-black text-[#2D0050]">Request account deletion</h1>
      <p className="mt-4 text-lg leading-8 text-[#2D0050]/70">
        You can request deletion of your ChopASAP customer account through our
        support team. Requests are currently handled manually.
      </p>

      <ol className="mt-8 space-y-5">
        <li className="flex gap-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2D0050] text-sm font-bold text-white">1</span>
          <p className="leading-7 text-[#2D0050]/75">Contact us using the WhatsApp button below or call <a className="font-bold text-[#F06000] underline underline-offset-4" href="tel:+237671286999">+237 671 286 999</a>.</p>
        </li>
        <li className="flex gap-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2D0050] text-sm font-bold text-white">2</span>
          <p className="leading-7 text-[#2D0050]/75">Tell us you want to delete your ChopASAP account and provide the phone number registered to it. Do not send your password, PIN, or one-time verification code.</p>
        </li>
        <li className="flex gap-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2D0050] text-sm font-bold text-white">3</span>
          <p className="leading-7 text-[#2D0050]/75">We may ask you to verify account ownership before processing the request. Information that must be retained for legal, accounting, dispute-resolution, or fraud-prevention purposes may be kept for the relevant period.</p>
        </li>
      </ol>

      <a
        href="https://wa.me/237671286999?text=I%20would%20like%20to%20request%20deletion%20of%20my%20ChopASAP%20account."
        target="_blank"
        rel="noopener noreferrer"
        className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#2D0050] px-6 py-4 font-bold text-white transition hover:bg-[#F06000]"
      >
        <MessageCircle size={19} /> Request deletion on WhatsApp
      </a>

      <p className="mt-7 border-t border-[#2D0050]/10 pt-6 text-sm leading-6 text-[#2D0050]/60">
        Read our <Link to="/privacy-policy" className="font-bold text-[#F06000] underline underline-offset-4">Privacy Policy</Link> to learn how we handle information and deletion requests.
      </p>
    </article>
  </main>
);

export default AccountDeletion;
