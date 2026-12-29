import Image from "next/image";
import { EMAIL, SOCIALS } from "@/data/site";

/** The page splits where the photo does: dark shirt against the light stage,
 *  light trousers against the dark band. The name is blended with `difference`,
 *  so its letters invert wherever they cross that line. */
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div aria-hidden="true" className="hero-band" />

      <div className="hero-intro">
        <p className="text-xl leading-snug font-medium text-balance sm:text-2xl">
          Junior fullstack developer. I&apos;ve interned on both sides of the
          stack, and I build real-time web apps in TypeScript and small tools
          in Go.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-solid">
            See projects
          </a>
          <a href={`mailto:${EMAIL}`} className="btn btn-outline">
            Email me
          </a>
        </div>
      </div>

      <Image
        src="/profile.webp"
        alt="Firyal Muhammad Azka, in a black shirt and white trousers"
        width={1024}
        height={1024}
        priority
        className="hero-photo"
      />

      <h1 className="hero-name display">
        <span>Firyal</span> <span>Muhammad</span> <span>Azka</span>
      </h1>

      <ul className="hero-links">
        {SOCIALS.map((item) => (
          <li key={item.label}>
            <a href={item.href} target="_blank" rel="noreferrer" className="link">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
