import clsx from 'clsx';
import { HomeButton, UserInfo } from './LobbyHeader';
import { LanguageMenu } from './Settings/LanguageMenu';
import { useSettings } from '../context/SettingsContext';

export const DefaultAppHeader = (props: { transparent?: boolean }) => {
  const { transparent } = props;
  const {
    settings: { language, setLanguage },
  } = useSettings();
  return (
    <div
      className={clsx(
        'rd__call-header',
        transparent && 'rd__call-header--transparent',
      )}
    >
      <div className="rd__call-header__title-group">
        <HomeButton />
        <UserInfo />
      </div>
      <div className="rd__call-header__documentation">
        <LanguageMenu language={language} setLanguage={setLanguage!} />
      </div>
    </div>
  );
};
