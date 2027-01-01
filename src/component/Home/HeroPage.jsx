import Image from "next/image";

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/hem.bhatta.16",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/yourhemb/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/hem-raj-bhatta-99a971198/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11H3.5V9Zm5.5 0h3.3v1.5h.1c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.2 2.2 4.2 5.1V20h-3.4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H9V9Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@your-channel",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.4V8.6l5.9 3.4-5.9 3.4Z" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="relative isolate overflow-hidden bg-slate-50">
        {/* Background image */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/herbg.jpg')" }}
        />

        {/* Background overlay */}
        <div className="absolute inset-0 -z-10 bg-white/85" />

        {/* Decorative elements */}
        <div className="absolute -left-40 -top-40 -z-10 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute -bottom-40 -right-32 -z-10 h-96 w-96 rounded-full bg-red-100/50 blur-3xl" />

        <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-10">
          {/* LEFT CONTENT */}
          <div className="order-2 lg:order-1">
            {/* Introduction label */}
            <div className="mb-7 flex items-center gap-3">
              <span className="h-0.5 w-10 bg-red-500" />
              <p className="text-xs font-bold tracking-[0.22em] text-slate-600 sm:text-sm">
                ENTREPRENEUR • EDUCATOR • LEADER
              </p>
            </div>
            {/* Main heading */}
            <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              Hem Raj
              <br />
              <span className="text-sky-600">Bhatta</span>
              <span className="text-red-500">.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Committed to transforming Nepal through quality education, a
              stronger economy, and meaningful employment opportunities for
              every generation.
            </p>{" "}
            {/* Professional identity */}
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm font-semibold text-sky-700">
                Education Leadership
              </span>
              <span className="rounded-full border border-red-200 bg-white/80 px-4 py-2 text-sm font-semibold text-red-600">
                Entrepreneurship
              </span>
              <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700">
                Public Engagement
              </span>
            </div>
            {/* Social media */}
            <div className="mt-10 border-t border-slate-200 pt-7">
              <p className="mb-4 text-xs font-bold tracking-[0.18em] text-slate-500">
                CONNECT WITH ME
              </p>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${social.name} profile`}
                    title={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-500 hover:bg-sky-600 hover:text-white hover:shadow-lg hover:shadow-sky-500/20"
                  >
                    <span className="h-5 w-5">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT - PROFILE IMAGE */}
          <div className="order-1 flex justify-center lg:order-2">
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute -inset-5 rounded-full border border-sky-300/70" />
              <div className="absolute -inset-10 rounded-full border border-slate-200/80" />

              {/* Decorative dots */}
              <div className="absolute -right-5 top-16 z-10 h-8 w-8 rounded-full bg-red-500 shadow-lg shadow-red-500/30" />
              <div className="absolute -bottom-3 -left-5 z-10 h-12 w-12 rounded-full bg-sky-500 shadow-lg shadow-sky-500/30" />

              {/* Profile image */}
              <div className="relative h-72 w-72 overflow-hidden rounded-full border-10 border-white bg-sky-100 shadow-2xl shadow-slate-300/60 sm:h-96 sm:w-96 lg:h-[430px] lg:w-[430px]">
                <Image
                  src="/profile.jpg"
                  alt="Hem Raj Bhatta"
                  fill
                  priority
                  sizes="(max-width: 640px) 288px, (max-width: 1024px) 384px, 430px"
                  className="object-cover object-center"
                />
              </div>

              {/* Floating professional identity */}
              <div className="absolute -bottom-7 right-0 z-20 rounded-2xl border border-slate-100 bg-white px-6 py-4 shadow-xl sm:-right-8">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-sky-500 ring-4 ring-sky-100" />
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Current Role
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      CCM, RSP | Educator
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="h-1 w-full bg-gradient-to-r from-sky-500 via-white to-red-500" />
      </section>
    </main>
  );
}
