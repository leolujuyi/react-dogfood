import de from './de.json';
import en from './en.json';
import es from './es.json';
import zh from './zh.json';

import { translations as sdkTranslations } from '@stream-io/video-react-sdk';

export const appTranslations = { de, en: { ...sdkTranslations.en, ...en }, es, zh };
export default appTranslations;
