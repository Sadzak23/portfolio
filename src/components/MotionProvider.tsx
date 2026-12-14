"use client";

import type { FC, ReactNode } from "react";
import { MotionConfig } from "framer-motion";

export const MotionProvider: FC<{ children: ReactNode }> = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
