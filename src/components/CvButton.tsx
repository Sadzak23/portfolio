import type { FC } from "react";
import { Download } from "lucide-react";
import { cv } from "@/data/documents";

interface Props {
  variant?: "solid" | "outlined";
  size?: "s" | "m";
  className?: string;
}

export const CvButton: FC<Props> = ({
  variant = "outlined",
  size = "m",
  className = "",
}) => (
  <div role="group" aria-label="CV" className={`cv-button ${className}`}>
    <a
      href={cv}
      target="_blank"
      rel="noopener noreferrer"
      className={`button ${variant} ${size}`}
    >
      View CV
    </a>
    <a
      href={cv}
      download
      className={`button ${variant} ${size} cv-button__download`}
      aria-label="Download CV"
      title="Download CV"
    >
      <Download aria-hidden />
    </a>
  </div>
);
