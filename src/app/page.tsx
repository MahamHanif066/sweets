"use client";

import { useState } from "react";

const products = [
  {
    title: "Dreamy Cakes",
    description: "Custom celebration cakes for your most special moments.",
    image: "/pink-cakes.jpg",
    badge: "Best seller",
  },
  {
    title: "Cloud Donuts",
    description: "Fresh, fluffy and loaded with chocolatey goodness.",
    image: "/donuts.jpg",
    badge: "Fan favourite",
  },
  {
    title: "Cute Mini Cakes",
    description: "Adorable mini cakes for birthdays and little celebrations.",
    image: "/cute-cakes.jpg",
    badge: "Extra cute",
  },
  {
    title: "Little Luxuries",
    description: "Pretty cupcakes that are almost too cute to eat.",
    image: "/cupcakes.jpg",
    badge: "Made with love",
  },
];

const features = [
  {
    icon: "✦",
    title: "Freshly made",
    text: "Small-batch desserts prepared with love.",
  },
  {
    icon: "♡",
    title: "Custom designs",
    text: "Colours, flavours and details made your way.",
  },
  {
    icon: "🎁",
    title: "Gift-ready",
    text: "Beautiful treats for birthdays and sweet surprises.",
  },
  {
    icon: "↗",
    title: "Easy ordering",
    text: "Message us and share your sweet idea.",
  },
];

export default function Home() {
  const [showOrder, setShowOrder] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf7] font-sans text-[#44292d]">
      {/* HERO */}
      <section className="min-h-screen bg-[radial-gradient(circle_at_85%_16%,rgba(248,202,211,.8),transparent_25%),radial-gradient(circle_at_8%_82%,rgba(247,220,196,.7),transparent_25%)] px-5 py-5 sm:px-10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white bg-white/70 px-5 py-3 backdrop-blur">
          <a href="#home" className="text-xl font-bold leading-none text-[#963b55]">
            Sweet <span className="italic">Trio</span>
            <span className="mt-1 block text-[7px] tracking-[0.3em]">
              BY MAHAM
            </span>
          </a>

          <div className="hidden gap-8 text-sm font-medium text-[#76565c] md:flex">
            <a href="#story">Our Story</a>
            <a href="#menu">Sweet Menu</a>
            <a href="#love">Why Us</a>
          </div>

          <button
            onClick={() => setShowOrder(true)}
            className="rounded-full bg-[#9e3e58] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7e2b42]"
          >
            Order a Treat
          </button>
        </nav>

        <div
          id="home"
          className="mx-auto grid max-w-7xl items-center gap-12 py-16 lg:grid-cols-2 lg:py-24"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#a45165]">
              HOMEMADE HAPPINESS, BEAUTIFULLY BOXED
            </p>

            <h1 className="mt-5 max-w-xl text-5xl font-semibold leading-tight sm:text-7xl">
              A little more{" "}
              <span className="italic text-[#a33e5a]">sweetness</span> in every
              day.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-7 text-[#76565c] sm:text-lg">
              From dreamy celebration cakes to fresh donuts and chocolatey
              little joys — Sweet Trio by Maham makes every craving feel
              special.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="rounded-full bg-[#9e3e58] px-6 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-1"
              >
                Explore the Menu →
              </a>

              <a
                href="#story"
                className="rounded-full border border-[#dcbac0] bg-white px-6 py-3.5 font-semibold text-[#80394d]"
              >
                Meet Sweet Trio
              </a>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-pink-300 text-xs text-white">
                  M
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-rose-400 text-xs text-white">
                  S
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-[#9e3e58] text-xs text-white">
                  ♥
                </span>
              </div>

              <p className="text-sm text-[#76565c]">
                <b className="text-[#44292d]">Made for your moments</b>
                <br />
                Birthdays, gifts, cravings & more
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -right-5 top-4 h-36 w-36 rounded-full bg-pink-200 blur-3xl" />
            <div className="absolute -bottom-6 -left-5 h-36 w-36 rounded-full bg-orange-100 blur-3xl" />

            <img
              src="/pink-cakes.jpg"
              alt="Sweet Trio pink custom cakes"
              className="relative h-[520px] w-full rotate-2 rounded-[2.5rem] border-8 border-white object-cover shadow-2xl"
            />

            <div className="absolute -bottom-5 -left-2 rounded-2xl bg-[#fffaf7] px-5 py-4 shadow-xl sm:-left-8">
              <p className="text-xl italic text-[#9e3e58]">Baked with love</p>
              <p className="mt-1 text-[10px] tracking-[0.14em] text-[#876569]">
                ONE SWEET BITE AT A TIME
              </p>
            </div>

            <div className="absolute -right-3 top-12 grid h-20 w-20 place-items-center rounded-full border-4 border-white bg-[#9e3e58] text-center text-xs font-bold uppercase leading-4 text-white shadow-lg">
              made
              <br />
              fresh
              <br />
              daily
            </div>
          </div>
        </div>
      </section>

      {/* 4 HIGHLIGHTS */}
      <section id="love" className="bg-[#542d35] px-5 py-16 text-white sm:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="border-l border-pink-300/40 pl-5">
              <span className="text-2xl text-pink-200">{feature.icon}</span>
              <h2 className="mt-3 text-lg font-semibold">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-pink-100/80">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT GALLERY: 4 IMAGES */}
      <section id="menu" className="px-5 py-24 sm:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.2em] text-[#a45165]">
            THE SWEET TRIO MENU
          </p>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">
              Pick your little joy.
            </h2>

            <p className="max-w-xs text-sm leading-6 text-[#806468]">
              Cakes, donuts, cupcakes and tiny treats that make life sweeter.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.title}
                className="group overflow-hidden rounded-[2rem] bg-white shadow-lg shadow-[#83505b]/10"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#8f304a]">
                    {product.badge}
                  </span>
                </div>

                <div className="px-5 py-5">
                  <h3 className="text-xl font-semibold">{product.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-[#806468]">
                    {product.description}
                  </p>

                  <button
                    onClick={() => setShowOrder(true)}
                    className="mt-4 text-sm font-bold text-[#9e3e58]"
                  >
                    Order now →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BAKERY PHOTO: 5TH IMAGE */}
      <section id="story" className="px-5 pb-24 sm:px-10">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#f5e5dc] lg:grid-cols-2">
          <img
            src="/bakery-display.jpg"
            alt="Sweet Trio bakery display"
            className="min-h-[350px] h-full w-full object-cover"
          />

          <div className="flex flex-col justify-center p-8 sm:p-14">
            <p className="text-xs font-bold tracking-[0.2em] text-[#a45165]">
              A NOTE FROM MAHAM
            </p>

            <h2 className="mt-4 text-4xl font-semibold italic leading-tight text-[#763549] sm:text-5xl">
              “The prettiest desserts should taste just as wonderful.”
            </h2>

            <p className="mt-6 leading-7 text-[#775b5d]">
              Sweet Trio began with a love for making ordinary days feel
              brighter. Every cake, donut and chocolate treat is handmade with
              thoughtful details, soft colours and a whole lot of heart.
            </p>

            <p className="mt-5 font-semibold text-[#8f304a]">
              — Maham, Founder & Baker
            </p>
          </div>
        </div>
      </section>

      {/* ORDER SECTION */}
      <section className="px-5 pb-20 sm:px-10">
        <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-[#9e3e58] px-7 py-14 text-center text-white shadow-xl">
          <p className="text-xs font-bold tracking-[0.2em] text-pink-100">
            YOUR SWEET MOMENT AWAITS
          </p>

          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
            Let’s make it delicious.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-pink-100">
            Tell us what you are celebrating, craving or gifting. We will bring
            the sweet details to life.
          </p>

          <button
            onClick={() => setShowOrder(true)}
            className="mt-8 rounded-full bg-white px-7 py-3.5 font-semibold text-[#8f304a]"
          >
            Start Your Order →
          </button>
        </div>
      </section>

      <footer className="border-t border-[#ead9d3] px-5 py-8 text-center text-sm text-[#876569]">
        © 2026 Sweet Trio by Maham — Homemade treats for happy moments.
      </footer>

      {/* POPUP */}
      {showOrder && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#3d2028]/50 p-5 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-[#fffaf7] p-8 text-center shadow-2xl">
            <button
              onClick={() => setShowOrder(false)}
              className="float-right text-2xl text-[#8f304a]"
              aria-label="Close"
            >
              ×
            </button>

            <p className="text-xs font-bold tracking-[0.2em] text-[#a45165]">
              SWEET TRIO BY MAHAM
            </p>

            <h2 className="mt-3 text-3xl font-semibold">Ready when you are!</h2>

            <p className="mt-4 leading-7 text-[#705558]">
              Apna WhatsApp number ya Instagram order link yahan connect kar
              dein.
            </p>

            <a
              href="https://wa.me/923001234567"
              className="mt-7 inline-block rounded-full bg-[#9e3e58] px-6 py-3 text-sm font-semibold text-white"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      )}
    </main>
  );
}