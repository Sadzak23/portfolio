import type { FC } from "react";
import { Section } from "@/components/Section";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const Projects: FC = () => (
  <Section
    id="projects"
    title="FEATURED PROJECTS"
    desc="A selection of projects showcasing my expertise in building scalable, performant, and user-centric applications."
  >
    <div className="projects">
      {projects.map((project, index) => (
        <ProjectCard key={project.title} {...project} index={index} />
      ))}
    </div>
  </Section>
);
