import type { FC } from "react";
import { Section } from "@/components/Section";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const Projects: FC = () => (
  <Section
    id="projects"
    title="Selected work"
    desc="Products I built or led, from government apps to tools I shipped on my own."
  >
    <div className="projects">
      {projects.map((project, index) => (
        <ProjectCard key={project.title} {...project} index={index} />
      ))}
    </div>
  </Section>
);
