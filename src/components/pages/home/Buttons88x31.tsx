import { useState } from "react";
import { Check, Copy } from "lucide-react";

const friendButtons = [
  {
    href: "https://vorlie.pl/",
    imgSrc: "/images/vorlie.png",
    alt: "vorlie.pl",
  },
  {
    href: "https://a35hie.me?utm_source=badge",
    imgSrc: "https://a35hie.me/badges/a35hie.png",
    alt: "Ashie's badge",
  },
  {
    href: "https://uwu.gal/about-us",
    imgSrc: "https://uwu.gal/button.png",
    alt: "uwu.gal",
  },
  {
    href: "https://byeoon.dev/",
    imgSrc: "https://byeoon.dev/img/button.png",
    alt: "byeoon.dev",
  },
  {
    href: "https://pre1ude.dev",
    imgSrc: "https://pre1ude.dev/blankie.png",
    alt: "pre1ude.dev",
  },
  {
    href: "https://specifix.dev/",
    imgSrc: "https://specifix.dev/images/88x31.png",
    alt: "specifix.dev",
  },
  {
    href: "https://megu.dev/",
    imgSrc: "https://uwu.gal/static/images/friends/megudev.png",
    alt: "megu.dev",
  },
  {
    href: "https://port19.xyz/",
    imgSrc:
      "https://raw.githubusercontent.com/port19x/port19.xyz/refs/heads/master/static/buttons/port19.gif",
    alt: "port19.xyz",
  },
  {
    href: "https://dvop.fyi",
    imgSrc: "https://dvop.fyi/images/frank.png",
    alt: "dvop.fyi",
  },
];

const myButtonCode =
  '<a href="https://vorlie.pl/" target="_blank"><img src="https://vorlie.pl/images/vorlie.png" alt="vorlie button" width="88" height="31" loading="lazy" /></a>';

export default function Buttons88x31() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(myButtonCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="bento buttons88" aria-label="88x31 web ring">
      <div className="bento-cell buttons88__cell">
        <div className="cell-bar">
          <span className="cell-label">
            04 / The Internet · {friendButtons.length} sites
          </span>

          <button
            type="button"
            className="buttons88__copy"
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check size={12} aria-hidden="true" />
                Copied HTML
              </>
            ) : (
              <>
                <Copy size={12} aria-hidden="true" />
                Get my button
              </>
            )}
          </button>
        </div>

        <div className="buttons88__grid">
          {friendButtons.map((button) => (
            <a
              key={button.href}
              href={button.href}
              target="_blank"
              rel="noopener noreferrer"
              className="buttons88__button"
              title={button.alt}
            >
              <img
                src={button.imgSrc}
                alt={button.alt}
                width={88}
                height={31}
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
