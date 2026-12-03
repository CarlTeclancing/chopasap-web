import { Link } from "react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";

interface LegalSection {
  title: string;
  body: string;
}

interface LegalPageProps {
  title: string;
  updated: string;
  introduction: string;
  sections: LegalSection[];
}

const LegalPage = ({ title, updated, introduction, sections }: LegalPageProps) => (
  <main className="bg-[#FFF9ED] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
    <article className="mx-auto max-w-4xl rounded-[2rem] border border-[#2D0050]/10 bg-white p-6 shadow-sm sm:p-10 lg:p-14">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#2D0050]/65 transition hover:text-[#F06000]">
        <ArrowLeft size={17} /> Back to ChopASAP
      </Link>
      <div className="mt-8 flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F06000]/10 text-[#F06000]">
          <ShieldCheck size={24} />
        </div>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F06000]">ChopASAP</span>
      </div>
      <h1 className="mt-4 text-4xl font-black tracking-tight text-[#2D0050] sm:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-[#2D0050]/55">Last updated: {updated}</p>
      <p className="mt-8 text-lg leading-8 text-[#2D0050]/75">{introduction}</p>

      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-extrabold text-[#2D0050]">{section.title}</h2>
            <p className="mt-2 leading-7 text-[#2D0050]/70">{section.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-10 border-t border-[#2D0050]/10 pt-6 text-sm text-[#2D0050]/65">
        Need help? <Link to="/contact" className="font-bold text-[#F06000] underline underline-offset-4">Contact ChopASAP support</Link>.
      </div>
    </article>
  </main>
);

export default LegalPage;
