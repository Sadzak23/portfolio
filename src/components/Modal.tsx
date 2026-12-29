"use client";

import { useEffect, useId, useRef, type FC, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import clsx from "clsx";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  children?: ReactNode;
  /** App demo: wide on desktop, fullscreen on phones, no footer */
  variant?: "demo";
}

export const Modal: FC<Props> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  variant,
}) => {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="modal__backdrop"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={clsx("modal__container", variant && `modal__container--${variant}`)}
          >
            <div className="modal__header">
              <div className="flex center column">
                <h2 id={titleId} className="modal__title">
                  {title}
                </h2>
                <p className="modal__subtitle">{description}</p>
              </div>
            </div>

            <button
              ref={closeRef}
              onClick={onClose}
              className="modal__close"
              aria-label="Close"
            >
              <X aria-hidden />
            </button>

            <div className="modal__body">{children}</div>

            {variant !== "demo" && (
              <div className="modal__footer">
                <Button label="Close" onClick={onClose} variant="outlined" size="s" />
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
