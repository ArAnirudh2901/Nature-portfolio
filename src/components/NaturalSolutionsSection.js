import Image from "next/image";

const solutionCards = [
  {
    title: "Compost Tea with Yeast Extract",
    description: "Boosts plant vitality with essential nutrients and immunity support.",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Sterilized Compost with Growth Microbes",
    description: "Encourages faster growth with carefully selected beneficial microbes.",
    image:
      "https://images.unsplash.com/photo-1469478715127-7fd4a4f33737?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Autoclaved Compost",
    description: "Improves soil structure while supporting resilient microbial life.",
    image:
      "https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=800&q=80",
  },
];

const featuredPost = {
  title: "Plants Around Us",
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt facilisis nunc lorem ipsum dolor sit amet.",
  date: "December 23, 2021",
  image:
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80",
};

const blogPosts = [
  {
    title: "Lush Gardens",
    description: "Lorem ipsum dolor sit amet, consectetur donec adipiscing elit.",
    date: "December 16, 2021",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "Exotic Nature",
    description: "Lorem ipsum dolor sit amet, consectetur donec adipiscing elit.",
    date: "November 11, 2021",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=500&q=80",
  },
  {
    title: "It Starts with Soil",
    description: "Lorem ipsum dolor sit amet, consectetur donec adipiscing elit.",
    date: "November 3, 2021",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=80",
  },
];

export default function NaturalSolutionsSection() {
  return (
    <section className="relative -mx-4 bg-[#f6f8f1] px-4 py-16 text-[#1c2415] sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-16">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,164,96,0.25),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12">
        <header className="space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.5em] text-[#8aa16c]">
            Growth Insights
          </p>
          <h2 className="text-3xl font-semibold text-[#1b2a18] sm:text-4xl">
            Natural Growth Solutions For <span className="text-[#6fb56e]">Healthy Plants</span>
          </h2>
          <p className="mx-auto max-w-3xl text-base text-[#4a5a3f]">
            Practical, science-backed care kits and stories to help you grow greener, happier plants. Explore curated
            blends, precision compost, and field notes from our community experts.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutionCards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_18px_70px_rgba(14,31,14,0.08)] ring-1 ring-[#dfe7d1]"
            >
              <div className="relative h-52 w-full">
                <Image src={card.image} alt={card.title} fill className="object-cover" sizes="(min-width:1024px) 25vw, 90vw" />
              </div>
              <div className="flex flex-1 flex-col gap-4 px-6 py-6">
                <div>
                  <h3 className="text-lg font-semibold text-[#1d2818]">{card.title}</h3>
                  <p className="mt-2 text-sm text-[#4a5a3f]">{card.description}</p>
                </div>
                <button className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-[#c4d3ad] px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#506637] transition hover:bg-[#e6f1d8]">
                  Shop Now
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
            </article>
          ))}
        </div>

        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-xl font-semibold text-[#1b2a18]">Latest Journal Highlights</h3>
            <button className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.5em] text-[#6fb56e]">
              View All Posts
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

          <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <article className="overflow-hidden rounded-3xl bg-white shadow-[0_18px_70px_rgba(14,31,14,0.08)] ring-1 ring-[#dfe7d1]">
              <div className="relative h-64 w-full">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  sizes="(min-width:1024px) 55vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3 px-6 py-6">
                <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[#8aa16c]">Featured</p>
                <h4 className="text-2xl font-semibold text-[#1d2818]">{featuredPost.title}</h4>
                <p className="text-sm text-[#4a5a3f]">{featuredPost.description}</p>
                <p className="text-xs uppercase tracking-[0.4em] text-[#8aa16c]">{featuredPost.date}</p>
              </div>
            </article>

            <div className="space-y-6">
              {blogPosts.map((post) => (
                <article key={post.title} className="flex gap-4 border-b border-[#e0e9d4] pb-4 last:border-b-0 last:pb-0">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(min-width:1024px) 15vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 space-y-1 text-left">
                    <h5 className="text-base font-semibold text-[#1d2818]">{post.title}</h5>
                    <p className="text-sm text-[#4a5a3f]">{post.description}</p>
                    <p className="text-xs uppercase tracking-[0.4em] text-[#8aa16c]">{post.date}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
