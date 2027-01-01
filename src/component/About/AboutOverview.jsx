import Link from "next/link";

const aboutItems = [
  {
    title: "About Me",
    description:
      "I am an educator, entrepreneur, and business leader committed to creating opportunities through education, institutional development, and meaningful initiatives for society.",
    link: "/about",
    linkText: "Discover My Journey",
  },
  {
    title: "My Belief",
    description:
      "I believe quality education is the foundation of a stronger nation. By connecting education with practical skills, innovation, and opportunity, we can build a better future for Nepal.",
    link: "/plan",
    linkText: "Explore My Vision",
  },
  {
    title: "My Work in Education",
    description:
      "My work focuses on educational leadership, institutional growth, student development, and career opportunities—helping individuals move towards a more capable and independent future.",
    link: "/journey",
    linkText: "Explore My Work",
  },
];

export default function AboutOverview() {
  return (
    <section className="bg-[#fdfbf7] px-6 py-20 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-10 lg:grid-cols-3 lg:gap-16">
          {aboutItems.map((item) => (
            <div key={item.title} className="flex flex-col items-start">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#873047] sm:text-4xl">
                {item.title}
              </h2>

              <p className="mt-5 text-base leading-[1.8] text-slate-700 sm:text-lg">
                {item.description}
              </p>

              <Link
                href={item.link}
                className="group mt-8 inline-flex items-center gap-3 border-b border-[#b8a99d] pb-2 text-sm font-bold text-slate-800 transition-colors duration-300 hover:border-[#873047] hover:text-[#873047]"
              >
                {item.linkText}
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
