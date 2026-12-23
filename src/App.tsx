import { useEffect } from 'react';
import { go, useRoute } from './router';
import { useUI } from './state/ui';
import { useSettings } from './state/settings';
import { useLibrary } from './state/library';
import { useIncoming } from './state/incoming';
import { useIntro } from './state/intro';
import { track } from './analytics';
import { sheetFromHash } from './link';
import { FaithHome } from './screens/FaithHome';
import { Reader } from './screens/Reader';
import { JournalScreen } from './screens/JournalScreen';
import { ToolboxScreen } from './screens/ToolboxScreen';
import { GoalsScreen } from './screens/GoalsScreen';
import { AcademyScreen } from './screens/AcademyScreen';
import { PortfolioScreen } from './screens/PortfolioScreen';
import { ChristmasScreen } from './screens/ChristmasScreen';
import { Settings } from './screens/Settings';
import { Privacy } from './screens/Privacy';
import { Terms } from './screens/Terms';
import { MenuSheet } from './components/MenuSheet';
import { NavigatorSheet } from './components/NavigatorSheet';
import { TextSettingsSheet } from './components/TextSettingsSheet';
import { NoteSheet } from './components/NoteSheet';
import { InstallSheet } from './components/InstallSheet';
import { FeedbackSheet } from './components/FeedbackSheet';
import { CompareSheet } from './components/CompareSheet';
import { XrefSheet } from './components/XrefSheet';
import { AskCrash, AskSheet } from './components/AskSheet';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ListenSheet } from './components/ListenSheet';
import { SearchSheet } from './components/SearchSheet';
import { LibrarySheet } from './components/LibrarySheet';
import { StudySheet } from './components/StudySheet';
import { DevotionalSheet } from './components/DevotionalSheet';
import { markShownToday, shownToday, useDevotional } from './state/devotional';
import { PlansSheet } from './components/PlansSheet';
import { DeleteAccountSheet } from './components/DeleteAccountSheet';
import { Toast } from './components/Toast';

let sheetFromLink = sheetFromHash(location.hash);

export default function App() {
  const route = useRoute();
  const { sheet, close } = useUI();

  const versionId = useSettings((s) => s.versionId);
  const installed = useLibrary((s) => !!s.installed[versionId]);
  const ready = useLibrary((s) => s.ready);
  const pending = useIncoming((s) => s.incoming !== null);

  // Skip the generic Open Bible onboarding intro so Faith & Code opens immediately
  const introDone = useIntro((s) => s.done);
  useEffect(() => {
    if (!introDone) useIntro.getState().finish();
  }, [introDone]);

  // If arrived via shared passage ?ref=..., open directly in Mi Biblia
  useEffect(() => {
    if (new URLSearchParams(location.search).has('ref') && route === '/') {
      go('/bible');
    }
  }, [route]);

  useEffect(() => {
    close();
    if (sheetFromLink) {
      const { name, day } = sheetFromLink;
      sheetFromLink = null;
      if (name === 'devotional') {
        track('link_open', { kind: 'devotional' });
        useDevotional.setState({ day: day ?? null, source: 'link' });
      }
      go('/bible');
      useUI.getState().open(name);
    }
  }, [route, close]);

  const devotionalOn = useSettings((s) => s.devotional);
  useEffect(() => {
    if (!devotionalOn || route !== '/bible' || !ready || !installed || pending || sheet || shownToday()) return;
    markShownToday();
    useDevotional.setState({ source: 'auto' });
    useUI.getState().open('devotional');
  }, [devotionalOn, route, ready, installed, pending, sheet]);

  return (
    <>
      {route === '/' && <FaithHome />}
      {route === '/bible' && <Reader />}
      {route === '/journal' && <JournalScreen />}
      {route === '/toolbox' && <ToolboxScreen />}
      {route === '/goals' && <GoalsScreen />}
      {route === '/academy' && <AcademyScreen />}
      {route === '/portfolio' && <PortfolioScreen />}
      {route === '/christmas' && <ChristmasScreen />}
      {route === '/settings' && <Settings />}
      {route === '/privacy' && <Privacy />}
      {route === '/terms' && <Terms />}

      {sheet === 'menu' && <MenuSheet />}
      {sheet === 'navigator' && <NavigatorSheet />}
      {sheet === 'text' && <TextSettingsSheet />}
      {sheet === 'note' && <NoteSheet />}
      {sheet === 'compare' && <CompareSheet />}
      {sheet === 'xrefs' && <XrefSheet />}
      {sheet === 'ask' && (
        <ErrorBoundary fallback={(reset) => <AskCrash onRetry={reset} />}>
          <AskSheet />
        </ErrorBoundary>
      )}
      {sheet === 'search' && <SearchSheet />}
      {sheet === 'library' && <LibrarySheet />}
      {sheet === 'study' && <StudySheet />}
      {sheet === 'devotional' && <DevotionalSheet />}
      {sheet === 'plans' && <PlansSheet />}
      {sheet === 'install' && <InstallSheet />}
      {sheet === 'feedback' && <FeedbackSheet />}
      {sheet === 'listen' && <ListenSheet />}
      {sheet === 'deleteAccount' && <DeleteAccountSheet />}
      <Toast />
    </>
  );
}
