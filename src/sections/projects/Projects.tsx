"use client";

import { useState, type FC } from "react";
import { Section } from "@/components/Section";
import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Sentio } from "@/sections/sentio/Sentio";

export const Projects: FC = () => {
  const [openDemo, setOpenDemo] = useState<Project["demo"]>();

  return (
    <Section
      id="projects"
      title="Selected work"
      desc="Products I built or led, from government apps to tools I shipped on my own."
    >
      <div className="projects">
        {projects.map(({ demo, ...project }, index) => (
          <ProjectCard
            key={project.title}
            {...project}
            onDemo={demo && (() => setOpenDemo(demo))}
            index={index}
          />
        ))}
      </div>

      <Sentio
        isOpen={openDemo === "sentio"}
        onClose={() => setOpenDemo(undefined)}
      />
    </Section>
  );
};
