"use client";

import { useRef, type FC } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { bebasNeue } from "@/utils/fonts";
import { cv } from "@/data/documents";
import { proof } from "@/data/profile";


export const Hero: FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);

  return (
    <section id="hero" ref={ref} className="hero">
      <motion.div
        className="hero__media"
        style={{ y: imageY, scale: imageScale }}
        aria-hidden
      >
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero__image"
        />
      </motion.div>
      <div className="hero__scrim" aria-hidden />

      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero__role rise" style={{ animationDelay: "0.1s" }}>
            Lead Frontend Engineer
          </p>
          <h1 className={`${bebasNeue.className} rise`} style={{ animationDelay: "0.2s" }}>
            Aleksandar
            <br />
            Sadžak
          </h1>
          <p className="hero__pitch rise" style={{ animationDelay: "0.35s" }}>
            I build the React and React Native foundations that banks and the
            Serbian government run on, and the shared libraries that let whole
            teams ship 40% faster.
          </p>
          <p className="hero__meta rise" style={{ animationDelay: "0.45s" }}>
            Belgrade, Serbia · Remote, CET-friendly · Open to Lead and Senior
            Frontend roles
          </p>
          <div className="hero__actions rise" style={{ animationDelay: "0.55s" }}>
            <a href="#experience" className="button solid m">
              See my work <ArrowDown aria-hidden />
            </a>
            <a href={cv} download className="button outlined m">
              Download CV <Download aria-hidden />
            </a>
          </div>
        </div>
      </div>

      <dl className="proof rise" style={{ animationDelay: "0.7s" }}>
        {proof.map((item) => (
          <div key={item.label} className="proof__item">
            <dt className="proof__label">{item.label}</dt>
            <dd className={`proof__value ${bebasNeue.className}`}>
              {item.value}
              {item.unit && <span className="proof__unit">{item.unit}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
