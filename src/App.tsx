import {useState} from 'react';
import {AppShell} from './components/layout/AppShell';
import {AddResourceSheet} from './components/modals/AddResourceSheet';
import {AuthModal} from './components/modals/AuthModal';
import {FilterSheet} from './components/modals/FilterSheet';
import {SettingsSheet} from './components/modals/SettingsSheet';
import {Toast} from './components/ui/Toast';
import type {LibrarySubTab, PrimaryTab, SearchFilters} from './types/library';
import {CollectionsView} from './views/CollectionsView';
import {FavouritesView} from './views/FavouritesView';
import {InboxView} from './views/InboxView';
import {LibraryView} from './views/LibraryView';
import {ResourceDetailView} from './views/ResourceDetailView';
import {SearchView} from './views/SearchView';

const DEFAULT_FILTERS: SearchFilters = {
  query: '',
  contentType: 'all',
  platform: 'all',
  status: 'all',
  collectionId: 'all',
  tagId: 'all',
  favouritesOnly: false,
  sortBy: 'recent',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<PrimaryTab>('library');
  const [librarySubTab, setLibrarySubTab] = useState<LibrarySubTab>('all');
  const [selectedResourceId, setSelectedResourceId] = useState<string | null>(null);
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);

  const [addSheetOpen, setAddSheetOpen] = useState(false);
  const [addInitialCollectionId, setAddInitialCollectionId] = useState<string | null>(null);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const handleSelectTab = (tab: PrimaryTab) => {
    setActiveTab(tab);
    setSelectedResourceId(null);
    setSearchOpen(false);
    if (tab !== 'collections') {
      setSelectedCollectionId(null);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenResource = (id: string) => {
    setSelectedResourceId(id);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenCollection = (id: string) => {
    setActiveTab('collections');
    setSelectedCollectionId(id);
    setSelectedResourceId(null);
    setSearchOpen(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenSearch = (initialQuery = '') => {
    setSearchOpen(true);
    setSelectedResourceId(null);
    if (initialQuery) {
      setFilters((prev) => ({...prev, query: initialQuery}));
    }
  };

  const handleOpenAdd = (collectionId: string | null = null) => {
    setAddInitialCollectionId(collectionId);
    setAddSheetOpen(true);
  };

  const hideMobileTopBar = Boolean(selectedResourceId) || searchOpen;

  return (
    <>
      <AppShell
        activeTab={activeTab}
        hideMobileTopBar={hideMobileTopBar}
        onSelectTab={handleSelectTab}
        onOpenAdd={() => handleOpenAdd(selectedCollectionId)}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onSelectCollectionShortcut={handleOpenCollection}
      >
        {selectedResourceId ? (
          <ResourceDetailView
            resourceId={selectedResourceId}
            onBack={() => setSelectedResourceId(null)}
            onOpenCollection={handleOpenCollection}
            onFilterByTag={(tagId) => {
              setSelectedResourceId(null);
              setFilters({...DEFAULT_FILTERS, tagId});
              setSearchOpen(true);
            }}
          />
        ) : searchOpen ? (
          <SearchView
            filters={filters}
            onChangeFilters={setFilters}
            onOpenFilterSheet={() => setFilterSheetOpen(true)}
            onSelectResource={handleOpenResource}
            onBack={() => setSearchOpen(false)}
          />
        ) : activeTab === 'library' ? (
          <LibraryView
            activeSubTab={librarySubTab}
            onChangeSubTab={setLibrarySubTab}
            onSelectResource={handleOpenResource}
            onSelectCollection={handleOpenCollection}
            onNavigateToCollections={() => handleSelectTab('collections')}
            onNavigateToFavourites={() => handleSelectTab('favourites')}
            onOpenSearch={handleOpenSearch}
            onOpenFilters={() => {
              setSearchOpen(true);
              setFilterSheetOpen(true);
            }}
            onOpenAdd={() => handleOpenAdd(null)}
          />
        ) : activeTab === 'inbox' ? (
          <InboxView
            onSelectResource={handleOpenResource}
            onOpenAdd={() => handleOpenAdd(null)}
          />
        ) : activeTab === 'collections' ? (
          <CollectionsView
            selectedCollectionId={selectedCollectionId}
            onSelectCollection={setSelectedCollectionId}
            onSelectResource={handleOpenResource}
            onOpenAddToCollection={(colId) => handleOpenAdd(colId)}
          />
        ) : (
          <FavouritesView
            onSelectResource={handleOpenResource}
            onGoToLibrary={() => handleSelectTab('library')}
          />
        )}
      </AppShell>

      {/* Modals & Sheets */}
      <AddResourceSheet
        open={addSheetOpen}
        initialCollectionId={addInitialCollectionId}
        onClose={() => setAddSheetOpen(false)}
        onSaved={(saved) => {
          // If user was inside a specific tab, keep navigation smooth; open detail if helpful or stay in current view
          if (saved.collectionId && activeTab === 'collections') {
            setSelectedCollectionId(saved.collectionId);
          }
        }}
        onOpenExisting={handleOpenResource}
      />

      <FilterSheet
        open={filterSheetOpen}
        filters={filters}
        onApply={(next) => {
          setFilters(next);
          setSearchOpen(true);
        }}
        onClose={() => setFilterSheetOpen(false)}
      />

      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onOpenAuth={() => {
          setSettingsOpen(false);
          setAuthOpen(true);
        }}
      />

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />

      <Toast />
    </>
  );
}
