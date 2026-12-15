"use client";

import { useState, type FC } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { bebasNeue } from "@/utils/fonts";
import { traits } from "@/data/profile";
import { AboutModal } from "@/sections/about/AboutModal";

export const About: FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="about" className="section about">
      <div className="about__intro">
        <h2>What the CV doesn&apos;t show</h2>
        <button
          type="button"
          className="button outlined s"
          onClick={() => setIsOpen(true)}
        >
          Read the full story <ArrowRight aria-hidden />
        </button>
      </div>

      <ul className="traits">
        {traits.map((t) => (
          <li key={t.title} className="trait">
            <h3 className={`trait__title ${bebasNeue.className}`}>{t.title}</h3>
            <p className="trait__text">{t.text}</p>
            {t.image ? (
              <div className="trait__media">
                <Image
                  src={t.image.src}
                  alt={t.image.alt}
                  width={480}
                  height={320}
                  sizes="(min-width: 1024px) 240px, 100vw"
                />
              </div>
            ) : (
              <div className="trait__media trait__media--empty" aria-hidden />
            )}
          </li>
        ))}
      </ul>

      <AboutModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </section>
  );
};
