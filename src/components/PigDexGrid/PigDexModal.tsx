import { Modal } from "../Modal/Modal";
import { PigDexGrid } from "./PigDexGrid";
import { useGameStore } from "../../store/useGameStore";
import { translate } from "../../services/i18n";

interface PigDexModalProps {
  onClose: () => void;
}

export function PigDexModal({ onClose }: PigDexModalProps) {
  const language = useGameStore((state) => state.language);

  return (
    <Modal title={translate(language, 'dexIntroTitle')} onClose={onClose}>
      <PigDexGrid />
    </Modal>
  );
}