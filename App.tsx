import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { MediaItem, MediaType, User, HistoryItem, View } from './types';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import MediaGrid from './components/MediaGrid';
import Modal from './components/Modal';
import AuthModal from './components/AuthModal';
import EditModal from './components/EditModal';
import LandingPage from './components/LandingPage';
import ProfilePage from './components/ProfilePage';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>(() => {
    const savedUsers = localStorage.getItem('users');
    return savedUsers ? JSON.parse(savedUsers) : [];
  });
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [editingMedia, setEditingMedia] = useState<MediaItem | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [authModalState, setAuthModalState] = useState<{ isOpen: boolean; error?: string }>({ isOpen: false });
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('');
  const [view, setView] = useState<View>('GALLERY');

  // Persist users to localStorage
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  // Load and save user-specific history from/to localStorage
  useEffect(() => {
    if (currentUser) {
      const userHistoryJson = localStorage.getItem(`history_${currentUser.id}`);
      setHistory(userHistoryJson ? JSON.parse(userHistoryJson) : []);
    } else {
      setHistory([]);
    }
  }, [currentUser]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`history_${currentUser.id}`, JSON.stringify(history));
    }
  }, [history, currentUser]);


  const handleFilesSelected = useCallback((files: FileList) => {
    if (!currentUser) return;

    const newMediaItems: MediaItem[] = Array.from(files)
      .map(file => {
        const type = file.type.startsWith('image/') ? MediaType.IMAGE : file.type.startsWith('video/') ? MediaType.VIDEO : null;
        if (!type) return null;

        const title = file.name.replace(/\.[^/.]+$/, "");

        return {
          id: `${file.name}-${Date.now()}`,
          userId: currentUser.id,
          name: file.name,
          title: title,
          description: `A media file named ${title}`,
          type: type,
          url: URL.createObjectURL(file),
        };
      })
      .filter((item): item is MediaItem => item !== null);

    setMediaItems(prevItems => [...prevItems, ...newMediaItems]);

    // Add to history
    const newHistoryItems: HistoryItem[] = newMediaItems.map(item => ({
      id: `hist-upload-${item.id}`,
      userId: currentUser.id,
      mediaId: item.id,
      mediaTitle: item.title,
      action: 'upload',
      timestamp: new Date().toISOString(),
    }));
    setHistory(prev => [...newHistoryItems, ...prev]);

  }, [currentUser]);

  const handleShare = useCallback((item: MediaItem) => {
    if (!currentUser) return;
    
    // Add view to history
    const newHistoryItem: HistoryItem = {
      id: `hist-view-${item.id}-${Date.now()}`,
      userId: currentUser.id,
      mediaId: item.id,
      mediaTitle: item.title,
      action: 'view',
      timestamp: new Date().toISOString(),
    };
    setHistory(prev => [newHistoryItem, ...prev]);

    setSelectedMedia(item);
    setIsShareModalOpen(true);
  }, [currentUser]);

  const handleEdit = useCallback((item: MediaItem) => {
    setEditingMedia(item);
  }, []);

  const handleUpdateMedia = (id: string, newTitle: string, newDescription: string) => {
    setMediaItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, title: newTitle, description: newDescription } : item
      )
    );
    setEditingMedia(null); // Close modal on save
  };

  const handleCloseModals = useCallback(() => {
    setIsShareModalOpen(false);
    setSelectedMedia(null);
    setEditingMedia(null);
    setAuthModalState({ isOpen: false });
  }, []);
  
  const handleAuth = (username: string, password: string, mode: 'login' | 'register') => {
    const normalizedUsername = username.toLowerCase();
    if (mode === 'register') {
      if (users.some(u => u.name.toLowerCase() === normalizedUsername)) {
        setAuthModalState({ isOpen: true, error: 'Username is already taken.' });
        return;
      }
      const newUser: User = { id: `user-${Date.now()}`, name: username, password };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      handleCloseModals();
    } else { // login
      const existingUser = users.find(u => u.name.toLowerCase() === normalizedUsername);
      if (existingUser && existingUser.password === password) {
        setCurrentUser(existingUser);
        handleCloseModals();
      } else {
        setAuthModalState({ isOpen: true, error: 'Invalid username or password.' });
      }
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('GALLERY');
  };
  
  const handleSearchSubmit = () => {
    setActiveFilter(searchQuery);
  };
  
  const handleNavigate = (newView: View) => {
    setView(newView);
  };

  const mediaForCurrentUser = useMemo(() => {
    if (!currentUser) return [];
    return mediaItems.filter(item => item.userId === currentUser.id);
  }, [mediaItems, currentUser]);

  const filteredMediaItems = useMemo(() => {
    if (!activeFilter) {
      return mediaForCurrentUser;
    }
    return mediaForCurrentUser.filter(item =>
      item.title.toLowerCase().includes(activeFilter.toLowerCase()) ||
      item.description.toLowerCase().includes(activeFilter.toLowerCase())
    );
  }, [mediaForCurrentUser, activeFilter]);


  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Header 
        user={currentUser}
        onLoginClick={() => setAuthModalState({ isOpen: true })}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onNavigate={handleNavigate}
        currentView={view}
      />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          {currentUser ? (
            view === 'GALLERY' ? (
              <>
                <FileUpload onFilesSelected={handleFilesSelected} />
                <div className="mt-12">
                  <MediaGrid 
                    items={filteredMediaItems} 
                    onShare={handleShare}
                    onEdit={handleEdit}
                    hasItems={mediaForCurrentUser.length > 0} 
                  />
                </div>
              </>
            ) : (
              <ProfilePage
                user={currentUser}
                history={history}
                mediaItems={mediaForCurrentUser}
              />
            )
          ) : (
            <LandingPage onLoginClick={() => setAuthModalState({ isOpen: true })} />
          )}
        </div>
      </main>
      {selectedMedia && (
        <Modal
          isOpen={isShareModalOpen}
          onClose={handleCloseModals}
          mediaItem={selectedMedia}
        />
      )}
      {editingMedia && (
        <EditModal
          isOpen={!!editingMedia}
          onClose={handleCloseModals}
          mediaItem={editingMedia}
          onSave={handleUpdateMedia}
        />
      )}
      <AuthModal
        isOpen={authModalState.isOpen}
        error={authModalState.error}
        onClose={handleCloseModals}
        onAuth={handleAuth}
      />
    </div>
  );
};

export default App;