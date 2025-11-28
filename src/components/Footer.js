export default function Footer() {
  return (
    <footer className="-mx-4 bg-[#6b8341] text-white sm:-mx-6 lg:-mx-10">
      <div className="px-4 py-12 sm:px-6 lg:px-12">
        <div className="mx-auto grid w-full max-w-6xl gap-12 border-b border-white/15 pb-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.6em]">N.A.T.U.R.E</p>
            <p className="text-sm text-white/80">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt facilisis nunc lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
            </p>
          </div>
          <div>
            <p className="text-lg font-semibold text-white">Sitemap</p>
            <nav className="mt-4 flex flex-col gap-2 text-sm text-white/85">
              {[
                "Home",
                "Visit",
                "Exhibitions",
                "Programs & Events",
                "Store",
                "Membership",
              ].map((item) => (
                <a key={item} href="#" className="transition hover:text-white">
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <div className="space-y-4">
            <p className="text-lg font-semibold text-white">Connect</p>
            <div className="flex gap-4 text-white/85">
              {[
                { label: "Twitter", icon: (
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 5.8c-.7.3-1.4.5-2.2.6a3.6 3.6 0 0 0 1.6-2 7.1 7.1 0 0 1-2.3.9 3.6 3.6 0 0 0-6.1 3.3 10.2 10.2 0 0 1-7.4-3.8 3.6 3.6 0 0 0 1.1 4.8c-.6 0-1.1-.2-1.6-.4v.1a3.6 3.6 0 0 0 2.9 3.5c-.5.1-1 .2-1.5.1a3.6 3.6 0 0 0 3.3 2.5A7.2 7.2 0 0 1 2 18.5 10.2 10.2 0 0 0 7.6 20c6.6 0 10.2-5.5 10.2-10.2v-.5A7.3 7.3 0 0 0 22 5.8Z" />
                  </svg>
                ) },
                { label: "Facebook", icon: (
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M15 4h2.5V1.5H15c-2.5 0-4 1.6-4 4V8H8v2.5h3v8h3v-8h3.3L18 8h-3V5c0-.8.3-1 1-1Z" />
                  </svg>
                ) },
                { label: "LinkedIn", icon: (
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9.5v9m12-4.5v4.5M6 5.5c0 .6-.4 1-1 1s-1-.4-1-1 .4-1 1-1 1 .4 1 1Zm6 13v-5.5c0-1.1.9-2 2-2s2 .9 2 2v5.5m-8 0v-9" />
                  </svg>
                ) },
                { label: "Email", icon: (
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 6h16c.6 0 1 .4 1 1v10c0 .6-.4 1-1 1H4c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1Z" />
                    <path d="m4 8 8 5 8-5" />
                  </svg>
                ) },
              ].map(({ label, icon }) => (
                <a key={label} href="#" aria-label={label} className="transition hover:text-white">
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#2f3b2c] px-4 py-4 text-center text-sm text-white/75 sm:px-6 lg:px-12">
        © {new Date().getFullYear()} Nature. All rights reserved.
      </div>
    </footer>
  );
}
