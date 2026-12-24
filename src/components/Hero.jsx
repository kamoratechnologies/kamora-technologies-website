import SystemMap from "./SystemMap";

export default function Hero() {
  return (
    <section className="hero-bg overflow-hidden text-white">
      <div className="wrap grid items-center gap-12 pb-16 pt-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:py-16">
        <div>
          <h1 className="text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl xl:text-7xl">
            Software that does the repeat work
          </h1>
          <p className="mt-7 max-w-[33rem] text-lg leading-relaxed text-[#c9d5e3] sm:text-xl sm:leading-relaxed">
            Kamora builds websites, mobile apps, CRM and ERP systems, and AI agents that connect to each other, so your team stops
            copying, chasing and retyping.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#contact" className="btn btn-gold !min-h-[54px] !px-7 !text-lg">
              Start a project
            </a>
            <a href="#services" className="py-3 text-lg font-semibold underline decoration-gold decoration-2 underline-offset-[7px] hover:text-gold">
              See our services
            </a>
          </div>
        </div>
        <SystemMap />
      </div>
    </section>
  );
}
