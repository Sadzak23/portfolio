import type { FC } from "react";

export const Footer: FC = () => (
  <footer className="footer">
    <p>© {new Date().getFullYear()} Aleksandar Sadžak. All rights reserved.</p>
  </footer>
);
