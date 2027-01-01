"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const photos = [
  { id: 2, src: "/gallery/photo1.jpeg", alt: "Photo 2", layout: "portrait" },
  { id: 3, src: "/gallery/photo2.jpeg", alt: "Photo 3", layout: "portrait" },
  { id: 4, src: "/gallery/photo3.jpeg", alt: "Photo 4", layout: "wide" },
  { id: 5, src: "/gallery/photo5.jpeg", alt: "Photo 5", layout: "medium" },
  { id: 6, src: "/gallery/photo6.jpeg", alt: "Photo 6", layout: "small" },
  { id: 7, src: "/gallery/photo7.jpeg", alt: "Photo 7", layout: "small" },
  { id: 8, src: "/gallery/photo8.jpeg", alt: "Photo 8", layout: "small" },
  { id: 9, src: "/gallery/photo9.jpeg", alt: "Photo 9", layout: "small" },
  { id: 10, src: "/gallery/photo10.jpeg", alt: "Photo 10", layout: "wide" },
];

const videos = Array.from({ length: 4 }, (_, index) => ({
  id: index + 1,
  src: `/gallery/video${index + 1}.mp4`,
  title: `Gallery Video ${index + 1}`,
}));

const layoutClasses = {
  wide: "col-span-12 sm:col-span-6 lg:col-span-5 row-span-2",
  portrait: "col-span-6 sm:col-span-3 lg:col-span-3 row-span-3",
  medium: "col-span-6 sm:col-span-4 lg:col-span-4 row-span-2",
  small: "col-span-6 sm:col-span-3 lg:col-span-2 row-span-2",
};

export default function GalleryPage() {
  return (
    <main className="bg-[#1f2529] text-white">
      {/* Gallery Header */}
      <section className="bg-[#fdfbf7] px-6 py-20 text-center">
        <p className="mb-3 text-sm font-bold tracking-[0.2em] text-sky-600">
          MOMENTS & MEMORIES
        </p>

        <h1 className="font-serif text-4xl font-semibold text-[#873047] sm:text-5xl">
          My Gallery
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
          A collection of moments, experiences, events, and activities from my
          journey in education, leadership, and public life.
        </p>
      </section>

      {/* Photo Gallery */}
      <section className="px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <p className="text-sm font-bold tracking-widest text-sky-400">
              PHOTOGRAPHS
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Captured Moments
            </h2>
          </div>

          <div className="grid grid-flow-dense grid-cols-12 auto-rows-16.25 gap-2 sm:auto-rows-18.75 sm:gap-3 lg:auto-rows-21.25">
            {photos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 4) * 0.08,
                  ease: "easeOut",
                }}
                className={`group relative overflow-hidden rounded-lg bg-[#30383d] ${layoutClasses[photo.layout]}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Gallery */}
      <section className="bg-[#fdfbf7] px-6 py-16 text-slate-900">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9">
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              Watch My Moments
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Videos featuring events, educational activities, conversations,
              and memorable experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
            {videos.map((video) => (
              <div
                key={video.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                <video
                  className="aspect-video w-full bg-black object-cover"
                  autoPlay
                  muted
                  playsInline
                  preload="metadata"
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
