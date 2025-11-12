import type { CSSProperties } from "react";

export default function Home() {
  const highlights = [
    {
      title: "Dewlit Canopy",
      description:
        "Morning dew pearls across the leaves, refracting golden light into vibrant teal streaks.",
    },
    {
      title: "City Slow-Mo",
      description:
        "A suspended splash mirrors the unrushed heartbeat of a city waking with purpose.",
    },
    {
      title: "Teal × Gold Harmony",
      description:
        "Vivid teal refreshes the senses while warm gold wraps the park in sunrise serenity.",
    },
  ];

  const dewDrops = [
    { top: "8%", left: "12%", delay: "0s", scale: 1 },
    { top: "18%", left: "78%", delay: "4s", scale: 1.2 },
    { top: "36%", left: "24%", delay: "2s", scale: 0.85 },
    { top: "58%", left: "68%", delay: "6s", scale: 1.15 },
    { top: "72%", left: "10%", delay: "1s", scale: 0.9 },
    { top: "82%", left: "50%", delay: "5s", scale: 1.05 },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#022C2B] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,215,111,0.35),transparent_55%),radial-gradient(circle_at_80%_15%,rgba(31,201,167,0.45),transparent_60%),radial-gradient(circle_at_10%_80%,rgba(20,77,62,0.6),transparent_65%)]" />
        <div className="absolute inset-0 mix-blend-screen bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2740%27%20height%3D%2740%27%20viewBox%3D%270%200%2040%2040%27%20fill%3D%27none%27%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%3E%3Cpath%20opacity%3D%270.14%27%20d%3D%27M20%200H21V40H20V0Z%27%20fill%3D%27%23F7C873%27/%3E%3Cpath%20opacity%3D%270.1%27%20d%3D%270%2020H40V21H0V20Z%27%20fill%3D%27%231FC9A7%27/%3E%3C/svg%3E')] bg-cover" />
      </div>

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-20 px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
        <section className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-teal-100 backdrop-blur">
              Urban Dawn
            </span>
            <div className="space-y-5">
              <h1 className="text-4xl font-semibold leading-tight text-teal-50 sm:text-5xl lg:text-6xl">
                Dew-Fresh Vitality in the Heart of the City
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-teal-100/90 sm:text-xl">
                Sunrise spills across the park as a bottle sweeps an arc through
                dew-laden leaves. Golden light catches the splash in slow
                motion, infusing the awakening skyline with crisp, vibrant
                energy.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#palette"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0FBCA6] via-[#11D3C2] to-[#F7C873] px-7 py-3 text-base font-semibold text-[#01312C] shadow-[0_18px_35px_rgba(14,188,166,0.35)] transition hover:shadow-[0_22px_45px_rgba(14,188,166,0.45)]"
              >
                Experience the Splash
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
              <div className="flex items-center gap-3 text-sm uppercase tracking-[0.4em] text-teal-100/75">
                <span className="h-[1px] w-10 bg-teal-100/40" />
                Immersive Visual Story
              </div>
            </div>
          </div>

          <div className="relative h-[420px] sm:h-[520px]">
            <div className="absolute inset-0 overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0C4537] via-[#106E61] to-[#FBD77A]/80 p-[1px] shadow-[0_45px_120px_rgba(1,50,49,0.55)]">
              <div className="relative h-full w-full rounded-[36px] bg-gradient-to-br from-[#033432] via-[#06635C] to-[#F8D777]/50">
                <SplashIllustration />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 rounded-3xl bg-white/5 p-8 backdrop-blur">
            <h2 className="text-2xl font-semibold text-[#F4E4B3]">
              Slow Motion, High Energy
            </h2>
            <p className="text-base leading-7 text-teal-50/85">
              The bottle’s arc sculpts a luminous ribbon, scattering droplets
              that shimmer like city lights awakening in the distance. Dew
              settles on emerald leaves, each bead catching sunlit gold and
              spreading it across the canopy in sparkling whispers.
            </p>
            <div className="grid gap-5 sm:grid-cols-3">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left shadow-[0_20px_40px_rgba(1,49,44,0.4)] transition-transform duration-500 hover:-translate-y-2"
                >
                  <h3 className="text-lg font-semibold text-[#F7C873]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-teal-100/80">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div
            id="palette"
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-[0_26px_60px_rgba(1,35,35,0.4)]"
          >
            <PalettePanel />
          </div>
        </section>
      </main>

      {dewDrops.map((drop, index) => (
        <span
          key={index}
          className="pointer-events-none absolute block h-8 w-8 rounded-full border border-white/30 bg-gradient-to-br from-white/40 via-white/20 to-transparent backdrop-blur-sm shadow-[0_0_30px_rgba(255,255,255,0.25)] animate-dew-drift"
          style={
            {
              top: drop.top,
              left: drop.left,
              animationDelay: drop.delay,
              "--drop-scale": `${drop.scale}`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function SplashIllustration() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute inset-x-8 bottom-16 h-64 rounded-full bg-gradient-to-br from-[#0FBCA6]/45 to-[#F7C873]/35 blur-3xl" />
      <div className="absolute bottom-10 h-[220px] w-[180px] rounded-full bg-gradient-to-b from-[#0FBCA6] via-[#12D5C1] to-[#F7C873] opacity-90 blur-[60px]" />
      <svg
        className="relative h-[320px] w-[320px]"
        viewBox="0 0 520 520"
        fill="none"
      >
        <defs>
          <radialGradient
            id="bottleCore"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(260 210) rotate(90) scale(210 120)"
          >
            <stop stopColor="#14D8C2" />
            <stop offset="0.7" stopColor="#0C6157" />
            <stop offset="1" stopColor="#033432" />
          </radialGradient>
          <linearGradient
            id="splash"
            x1="90"
            y1="128"
            x2="430"
            y2="320"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.15" stopColor="#19E0C8" />
            <stop offset="0.45" stopColor="#0FBCA6" />
            <stop offset="0.9" stopColor="#F6C66F" />
          </linearGradient>
        </defs>
        <path
          d="M220 110C220 94 236 76 260 76C284 76 300 94 300 110V152C300 172 284 184 260 184C236 184 220 172 220 152V110Z"
          fill="url(#bottleCore)"
          opacity="0.85"
        />
        <path
          d="M196 180C196 164 212 152 236 152H284C308 152 324 164 324 180V320C324 364 296 404 260 404C224 404 196 364 196 320V180Z"
          fill="url(#bottleCore)"
        />
        <path
          d="M96 302C142 286 210 250 292 246C348 243 382 266 418 284C450 300 456 346 426 366C378 398 330 376 282 372C210 366 154 404 108 398C72 394 52 316 96 302Z"
          fill="url(#splash)"
          opacity="0.75"
        />
        <path
          d="M138 214C168 198 228 176 302 178C360 180 396 204 428 226C456 246 442 296 406 304C356 314 320 260 268 254C202 246 150 294 118 294C96 294 104 232 138 214Z"
          fill="url(#splash)"
          opacity="0.68"
        />
        <path
          d="M212 116C212 100 228 88 252 88C276 88 292 100 292 116C292 130 276 142 252 142C228 142 212 130 212 116Z"
          fill="#F7F9F8"
          fillOpacity="0.25"
        />
        <path
          d="M180 328C204 360 238 378 272 378C306 378 340 360 364 328"
          stroke="#F9D06A"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="18 26"
          opacity="0.8"
        />
      </svg>
      <footer className="absolute bottom-8 flex w-full items-center justify-between px-12">
        <div className="h-14 w-14 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm" />
        <div className="h-[3px] w-32 rounded-full bg-gradient-to-r from-[#0FBCA6] via-white/70 to-[#FBD77A]" />
      </footer>
      <div className="absolute inset-x-12 bottom-0 h-24 rounded-t-[60%] bg-[radial-gradient(circle_at_center,rgba(247,200,115,0.18),transparent_75%)]" />
    </div>
  );
}

function PalettePanel() {
  const swatches = [
    {
      label: "Golden Dawn",
      value: "#F7C873",
      description: "Warm sunburst glow catching dew and skyline glass.",
    },
    {
      label: "Vital Teal",
      value: "#0FBCA6",
      description: "Fresh, vibrant energy echoing through the splash.",
    },
    {
      label: "Leaf Veil",
      value: "#0A3C35",
      description: "Deep foliage embracing the morning light.",
    },
  ];

  return (
    <div className="flex h-full flex-col gap-6">
      <header className="space-y-2">
        <span className="text-xs uppercase tracking-[0.35em] text-teal-100/60">
          Grading Palette
        </span>
        <h3 className="text-2xl font-semibold text-teal-50">
          Teal &amp; Golden Symbiosis
        </h3>
        <p className="text-sm leading-6 text-teal-100/75">
          A cinematic balance of invigorating teal freshness and radiant gold
          warmth, amplifying the dew’s sparkle and water’s motion.
        </p>
      </header>
      <div className="flex flex-1 flex-col justify-between gap-5">
        {swatches.map((swatch) => (
          <div key={swatch.value} className="flex items-center gap-4">
            <div
              className="h-16 w-16 rounded-2xl shadow-[0_14px_28px_rgba(0,0,0,0.35)]"
              style={{ background: swatch.value }}
            />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#F7ECCC]">
                {swatch.label}
              </p>
              <p className="text-xs uppercase tracking-[0.3em] text-teal-100/50">
                {swatch.value}
              </p>
              <p className="text-xs leading-5 text-teal-100/70">
                {swatch.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-teal-100/60">
        Grading pushes teal midtones for crisp vegetation while golden highlights
        bathe the splash, preserving the park’s serenity and the city’s awakening
        pulse.
      </div>
    </div>
  );
}
