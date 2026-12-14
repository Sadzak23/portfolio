import type { FC } from "react";

interface Props {
  title: string;
  preHeadline?: string;
  desc?: string;
}

export const SectionHeader: FC<Props> = ({ title, preHeadline, desc }) => (
  <div className="section-header">
    {preHeadline && <p className="pre-headline">{preHeadline}</p>}
    <h2>{title}</h2>
    {desc && <p>{desc}</p>}
  </div>
);
