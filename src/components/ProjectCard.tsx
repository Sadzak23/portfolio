"use client";

import type { FC } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, MonitorPlay, Play } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  sourceUrl?: string;
  googlePlayUrl?: string;
  onDemo?: () => void;
  index: number;
}

export const ProjectCard: FC<ProjectCardProps> = ({
  title,
  description,
  image,
  techStack,
  liveUrl,
  sourceUrl,
  googlePlayUrl,
  onDemo,
  index,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.15 }}
    className="project-card"
  >
    {/* Image Container */}
    <img src={image} alt="" loading="lazy" decoding="async" className="project-card__image" />

    {/* Content */}
    <div className="project-card__content">
      <div className="flex column gap-3 grow">
        <h3>{title}</h3>
        <p className="project-card__description">{description}</p>
      </div>
      {/* Tech Stack Tags */}
      <div className="flex gap-2 wrap">
        {techStack.map((tech) => (
          <span key={tech} className="tech-tag">
            {tech}
          </span>
        ))}
      </div>
      {/* Actions */}
      <div className="flex gap-3">
        {sourceUrl && (
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="button outlined s">
            Code <Github aria-hidden />
          </a>
        )}
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="button solid s">
            Live <ExternalLink aria-hidden />
          </a>
        )}
        {onDemo && (
          <button type="button" onClick={onDemo} aria-haspopup="dialog" className="button solid s">
            Demo <MonitorPlay aria-hidden />
          </button>
        )}
        {googlePlayUrl && (
          <a href={googlePlayUrl} target="_blank" rel="noopener noreferrer" className="button solid s">
            Google Play <Play aria-hidden />
          </a>
        )}
      </div>
    </div>
  </motion.div>
);
