import type { FC } from "react";
import { Section } from "@/components/Section";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const Projects: FC = () => (
  <Section
    id="projects"
    title="Selected work"
    desc="Production apps for banks, government and clients."
  >
    <div className="projects">
      {projects.map((project, index) => (
        <ProjectCard key={project.title} {...project} index={index} />
      ))}
    </div>
  </Section>
);
