import { createFileRoute } from "@tanstack/react-router";
import interiorAsset from "@/assets/interior.jpeg.asset.json";
import signAsset from "@/assets/sign.jpeg.asset.json";
import atmAsset from "@/assets/atm.jpeg.asset.json";
import { MapPin, Phone, Clock, Star, WashingMachine, Wind, Sparkles, Banknote } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Twinbrook Laundromat — Rockville, MD" },
      { name: "description", content: "Twinbrook Laundromat in Rockville, MD. Clean machines, powerful dryers, helpful staff, and an on-site ATM. Open daily until 11 PM at 2131 Veirs Mill Rd." },
      { property: "og:title", content: "Twinbrook Laundromat — Rockville, MD" },
      { property: "og:description", content: "Clean machines, powerful dryers, helpful staff, and an on-site ATM. Open daily until 11 PM at 2131 Veirs Mill Rd, Rockville, MD." },
      { property: "og:url", content: "https://joy-web-artisans.lovable.app/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://joy-web-artisans.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Laundry",
          name: "Twinbrook Laundromat",
          image: "https://joy-web-artisans.lovable.app/favicon.ico",
          telephone: "+1-240-907-2910",
          url: "https://joy-web-artisans.lovable.app/",
          address: {
            "@type": "PostalAddress",
            streetAddress: "2131 Veirs Mill Rd",
            addressLocality: "Rockville",
            addressRegion: "MD",
            postalCode: "20851",
            addressCountry: "US",
          },
          openingHoursSpecification: [{
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
            opens: "07:00",
            closes: "23:00",
          }],
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.6",
            reviewCount: "178",
          },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 font-bold tracking-tight">
            <WashingMachine className="h-6 w-6 text-primary" />
            <span>Twinbrook Laundromat</span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#services" className="hover:text-foreground">Services</a>
            <a href="#hours" className="hover:text-foreground">Hours</a>
            <a href="#reviews" className="hover:text-foreground">Reviews</a>
            <a href="#visit" className="hover:text-foreground">Visit</a>
          </nav>
          <a
            href="tel:+12409072910"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Phone className="h-4 w-4" /> Call
          </a>
        </div>
      </header>

      <main>
      <section id="top" className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              4.6 stars · 178 Google reviews
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
              Rockville's friendly neighborhood laundromat.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Clean machines, powerful dryers, and a helpful staff that treats every load — even the grubby dog beds — like it matters.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=2131+Veirs+Mill+Rd+Rockville+MD+20851"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MapPin className="h-4 w-4" /> Get directions
              </a>
              <a
                href="#hours"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <Clock className="h-4 w-4" /> See hours
              </a>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-6 text-sm">
              <div>
                <dt className="text-muted-foreground">Open until</dt>
                <dd className="mt-1 font-semibold">11:00 PM</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Rating</dt>
                <dd className="mt-1 font-semibold">4.6 / 5</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Since</dt>
                <dd className="mt-1 font-semibold">Rockville favorite</dd>
              </div>
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl" aria-hidden />
            <img
              src={interiorAsset.url}
              alt="Rows of clean washers and dryers inside Twinbrook Laundromat"
              className="relative rounded-3xl border border-border shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section id="services" className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">What we offer</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Everything you need for a great wash day.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: WashingMachine, title: "Self-service washers", body: "A full range of machine sizes, from everyday loads to king-size comforters and the grubbiest dog beds." },
              { icon: Wind, title: "Powerful dryers", body: "High-capacity dryers that get your laundry warm, fluffy, and out the door fast." },
              { icon: Sparkles, title: "Helpful, hands-on staff", body: "Our team is on-site and happy to help — whether you're a first-timer or juggling three carts." },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-6 overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[2fr_3fr]">
            <img
              src={atmAsset.url}
              alt="On-site ATM inside Twinbrook Laundromat"
              loading="lazy"
              className="h-full max-h-80 w-full object-cover md:max-h-none"
            />
            <div className="flex flex-col justify-center p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
                <Banknote className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">On-site ATM & cash access</h3>
              <p className="mt-3 text-muted-foreground">
                Short on quarters or bills? Our in-store ATM is right by the machines, so you can grab cash without leaving your load.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="hours" className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Hours & location</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Open late, seven days a week.</h2>
            <p className="mt-4 text-muted-foreground">
              Drop in whenever it fits your day. We're right on Veirs Mill Rd with plenty of parking out front.
            </p>
            <div className="mt-8 rounded-2xl border border-border bg-card p-6">
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 text-primary" />
                <div className="w-full">
                  <div className="flex items-center justify-between font-semibold">
                    <span>Daily</span>
                    <span>Open · Closes 11 PM</span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Adjusted hours may apply for the 4th of July (Observed).
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=2131+Veirs+Mill+Rd+Rockville+MD+20851"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-secondary"
              >
                <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold">2131 Veirs Mill Rd</p>
                  <p className="text-sm text-muted-foreground">Rockville, MD 20851</p>
                </div>
              </a>
              <a
                href="tel:+12409072910"
                className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-secondary"
              >
                <Phone className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold">(240) 907-2910</p>
                  <p className="text-sm text-muted-foreground">Give us a call</p>
                </div>
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
              <img
                src={signAsset.url}
                alt="Twinbrook Laundromat street sign at 2131 Veirs Mill Rd"
                loading="lazy"
                className="h-56 w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
              <iframe
                title="Map to Twinbrook Laundromat"
                src="https://www.google.com/maps?q=2131+Veirs+Mill+Rd+Rockville+MD+20851&output=embed"
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Kind words</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">What our neighbors say.</h2>
            </div>
            <div className="hidden items-center gap-2 md:flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
              <span className="ml-2 text-sm font-semibold">4.6 / 5</span>
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <figure className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed">
                “Even though I now have a functioning washing machine at home, it has a small capacity so I have to go elsewhere to wash some things. The employees at Twinbrook Laundromat helped me when I was struggling with two large and VERY grubby dog beds. I appreciate the good customer service!”
              </blockquote>
              <figcaption className="mt-5 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Hannah W.</span> · Rockville, MD
              </figcaption>
            </figure>
            <figure className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed">
                “The staff was helpful, the washers were clean, the dryers were powerful, and overall it was a pretty pleasant experience.”
              </blockquote>
              <figcaption className="mt-5 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Michelle H.</span> · San Francisco, CA
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="visit" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Bring your next load by.</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Machines are warm, staff is ready, and there's still plenty of time — we're open until 11 PM tonight.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=2131+Veirs+Mill+Rd+Rockville+MD+20851"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <MapPin className="h-4 w-4" /> Directions
            </a>
            <a
              href="tel:+12409072910"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-secondary"
            >
              <Phone className="h-4 w-4" /> (240) 907-2910
            </a>
          </div>
        </div>
      </section>

      </main>

      <footer className="border-t border-border bg-secondary/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <WashingMachine className="h-4 w-4 text-primary" />
            Twinbrook Laundromat
          </div>
          <p>2131 Veirs Mill Rd · Rockville, MD 20851</p>
          <p>© {new Date().getFullYear()} Twinbrook Laundromat</p>
        </div>
      </footer>
    </div>
  );
}
