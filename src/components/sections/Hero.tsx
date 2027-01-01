import Image from "next/image";
import Link from "next/link";
// AI illustration, captioned as such. Replace through content/assets.json when a real photograph is approved.
import hero from "../../../public/images/hero/home.webp";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative bg-navy-900 text-white">
      <div className="relative aspect-[4/3] sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[52%]">
        <Image
          src={hero}
          alt="Illustration of a technician fitting solar panels to the roof of a house"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="object-cover"
        />
        <p className="absolute bottom-2 right-2 bg-navy-900/80 px-2 py-0.5 text-xs text-white">Illustrative image</p>
        <div className="absolute inset-y-0 left-0 hidden w-32 bg-linear-to-r from-navy-900 to-transparent lg:block" />
      </div>
      <div className="container-page relative">
        <div className="py-12 sm:py-16 lg:flex lg:min-h-150 lg:w-[50%] lg:flex-col lg:justify-center">
          <p className="eyebrow text-yellow-400">Clean energy. Smarter living.</p>
          <h1 id="hero-title" className="mt-4 font-heading text-[clamp(1.75rem,8vw,3rem)] font-bold leading-[1.12] tracking-tight xl:text-[3.5rem]">
            Reliable power.
            <br />
            Brighter possibilities.
          </h1>
          <p className="mt-5 max-w-md text-lg text-slate-200">Smart solar energy solutions for your home and business.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact#quote" className="btn btn-primary">
              Request a Quote
            </Link>
            <Link href="/products" className="btn btn-on-navy">
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
