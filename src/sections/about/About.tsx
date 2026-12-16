"use client";

import { useState, type FC } from "react";
import { ArrowRight } from "lucide-react";
import { bebasNeue } from "@/utils/fonts";
import { traits } from "@/data/profile";
import { AboutModal } from "@/sections/about/AboutModal";
import { TraitPhotos } from "@/sections/about/TraitPhotos";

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
            <TraitPhotos photos={t.images} label={t.title} />
          </li>
        ))}
      </ul>

      <AboutModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </section>
  );
};
