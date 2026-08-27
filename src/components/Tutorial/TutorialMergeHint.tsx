import { useGameStore } from '../../store/useGameStore';
import { translate } from '../../services/i18n';

import styles from './TutorialMergeHint.module.css';

export function TutorialMergeHint() {
    const language = useGameStore((state) => state.language);

    return <div className={styles.banner}>{translate(language, 'mergeHint')}</div>
}