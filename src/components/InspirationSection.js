import Image from "next/image";

export default function InspirationSection({ images }) {
  const { shelf, lounge } = images;

  return (
    <section className="relative mt-8 -mx-4 bg-[#657d3c] px-4 py-10 text-white shadow-[0_24px_65px_rgba(5,15,5,0.45)] sm:mt-10 sm:-mx-6 sm:px-6 lg:mt-14 lg:px-12">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.18) 0, transparent 45%), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.12) 0, transparent 40%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl ring-1 ring-white/10">
            <Image
              src={shelf}
              alt="Assortment of potted plants on a shelf"
              fill
              sizes="(min-width: 1024px) 50vw, 90vw"
              className="object-cover"
              priority={false}
            />
          </div>
          <div className="space-y-4 text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.5em] text-white/70">
              Botanical Escapes
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Discover Yourself With Nature
            </h2>
            <p className="text-base leading-relaxed text-white/80">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt facilisis nunc. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Tincidunt facilisis nunc lorem ipsum dolor amet.
            </p>
            <button className="inline-flex items-center gap-3 rounded-full border border-white/70 px-6 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-white/10">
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
            </button>
          </div>
        </div>
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="relative aspect-[7/3] w-full max-w-5xl overflow-hidden rounded-3xl ring-1 ring-white/10">
            <Image
              src={lounge}
              alt="Cozy lounge seating filled with plants"
              fill
              sizes="(min-width: 1024px) 70vw, 90vw"
              className="object-contain object-center"
              priority={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
