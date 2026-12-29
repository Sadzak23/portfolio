import type { FC } from "react";
import { Modal } from "@/components/Modal";
import { SentioApp } from "./SentioApp";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const Sentio: FC<Props> = ({ isOpen, onClose }) => (
  <Modal
    variant="demo"
    isOpen={isOpen}
    onClose={onClose}
    title="Sentio Home"
    description="Drag the blind and the light bars, switch the AC mode."
  >
    <SentioApp />
  </Modal>
);
