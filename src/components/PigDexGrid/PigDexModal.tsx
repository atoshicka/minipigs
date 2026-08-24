import { Modal } from "../Modal/Modal";
import { PigDexGrid } from "./PigDexGrid";

interface PigDexModalProps {
  onClose: () => void;
}

export function PigDexModal({ onClose }: PigDexModalProps) {
  return (
    <Modal title="Свинапедия" onClose={onClose}>
      <PigDexGrid />
    </Modal>
  );
}