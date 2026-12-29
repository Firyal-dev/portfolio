import Link from "next/link";
import { EMAIL, SOCIALS } from "@/data/site";

const [mailbox, domain] = EMAIL.split("@");

export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="wrap pt-24 pb-10 md:pt-32">
        <h2 className="max-w-prose text-xl font-medium sm:text-2xl">
          I&apos;m open to fullstack web development opportunities. Send me an
          email.
        </h2>
        <a href={`mailto:${EMAIL}`} className="footer-email display">
          {mailbox}
          <wbr />@{domain}
        </a>

        <div className="mt-24 flex flex-col gap-6 md:flex-row md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {SOCIALS.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer" className="link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/play" className="link self-start">
            Play the space shooter
          </Link>
        </div>
      </div>
    </footer>
  );
}
