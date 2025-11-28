import Image from "next/image";
import InspirationSection from "@/components/InspirationSection";
import NaturalSolutionsSection from "@/components/NaturalSolutionsSection";
import Footer from "@/components/Footer";

const leafBackdrop = "/plant-background.jpg";

const plantImage = "/potted-plant.png";

const navLinks = ["Home", "Plants", "About", "Contact"];

const inspirationImages = {
  shelf: "/plant.png",
  lounge: "/seating-area.png",
};

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-10 text-white sm:px-6 lg:py-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] sm:h-[680px] lg:h-[760px]">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${leafBackdrop})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/40" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-5 sm:px-8 lg:px-10">
        <div className="relative w-full overflow-hidden rounded-[36px] bg-white/10 px-6 py-5 shadow-[0_18px_90px_rgba(0,0,0,0.38)] ring-1 ring-white/20 backdrop-blur-[8px] sm:px-9 lg:px-12 lg:py-8">
          <div className="absolute inset-0 bg-gradient-to-br from-[#f7fff1]/5 via-[#0f2c16]/30 to-[#021106]/60" aria-hidden="true" />
          <div className="relative z-10">
            <header className="flex flex-col gap-5 border-b border-white/15 pb-6 lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center">
              <span className="text-xs font-semibold uppercase tracking-[0.6em] text-white">
                N.A.T.U.R.E
              </span>
              <nav className="flex flex-wrap gap-4 text-[0.75rem] font-medium uppercase tracking-[0.4em] text-white/80 lg:justify-center">
                {navLinks.map((label) => (
                  <a key={label} href="#" className="transition hover:text-white">
                    {label}
                  </a>
                ))}
              </nav>
              <div className="flex items-center gap-3 text-white/80 lg:justify-end">
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition hover:border-white hover:text-white"
                  aria-label="Search"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m16.5 16.5 3.5 3.5" />
                  </svg>
                </button>
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition hover:border-white hover:text-white"
                  aria-label="Download brochure"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M12 5v11" />
                    <path d="m7 11 5 5 5-5" />
                    <path d="M5 19h14" />
                  </svg>
                </button>
              </div>
            </header>

            <section className="grid gap-5 pt-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center">
              <div className="space-y-5">
                <h1 className="text-[34px] font-semibold leading-snug text-white sm:text-[46px]">
                  Welcome To BotaniCheck Affordable Plant Disease Testing You Can Trust
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                  Your trusted partner in plant care. Whether you are nurturing a houseplant
                  collection or managing a nursery, BotaniCheck helps you protect and grow
                  your plants with precision diagnostics and science-backed growth
                  solutions.
                </p>
                <a
                  href="#learn-more"
                  className="inline-flex items-center gap-3 rounded-full bg-[#b8f5c2] px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#10391f] transition hover:bg-white"
                >
                  Learn More
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </a>
              </div>
              <div className="flex items-center justify-center lg:justify-end">
                <Image
                  src={plantImage}
                  alt="Decorative plant"
                  width={320}
                  height={320}
                  sizes="(min-width: 1024px) 320px, 60vw"
                  className="h-[320px] w-[320px] max-w-full object-contain drop-shadow-[0_22px_60px_rgba(0,0,0,0.55)]"
                  priority={false}
                />
              </div>
            </section>
          </div>
        </div>
      </div>

      <InspirationSection images={inspirationImages} />
      <NaturalSolutionsSection />
      <Footer />
    </div>
  );
}
 