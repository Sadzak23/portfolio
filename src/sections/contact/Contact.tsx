import type { FC } from "react";
import { Section } from "@/components/Section";
import { ContactContent } from "@/sections/contact/ContactContent";

export const Contact: FC = () => (
  <Section
    id="contact"
    title="Let's talk"
    desc="A Lead or Senior Frontend role, or a React / React Native project. Tell me what you're building."
  >
    <ContactContent />
  </Section>
);
