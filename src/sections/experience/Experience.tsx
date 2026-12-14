"use client";

import { useRef, type FC } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { bebasNeue } from "@/utils/fonts";
import { experience } from "@/data/profile";

export const Experience: FC = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="section experience">
      <div className="experience__intro">
        <h2>Experience</h2>
        <p>
          Ten years of writing code that people use every day, seven of them in
          product teams, most recently for banks and government.
        </p>
      </div>

      <ol className="timeline" ref={listRef}>
        <span className="timeline__track" aria-hidden>
          <motion.span
            className="timeline__fill"
            style={{ scaleY: progress }}
          />
        </span>
        {experience.map((job) => (
          <li key={job.company} className="timeline__item">
            <p className={`timeline__period ${bebasNeue.className}`}>
              {job.period}
            </p>
            <h3>
              {job.role} <span className="timeline__company">{job.company}</span>
            </h3>
            <p className="timeline__text">{job.text}</p>
            {job.highlights && (
              <ul className="timeline__highlights">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
};
