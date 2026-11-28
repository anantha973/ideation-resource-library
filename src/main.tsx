import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {AuthProvider} from './context/AuthContext.tsx';
import {LibraryProvider} from './context/LibraryContext.tsx';
import {libraryRepository} from './services/libraryRepository.ts';
import './index.css';

// Apply persisted theme synchronously before initial paint to prevent flash
const initialTheme = libraryRepository.loadTheme();
document.documentElement.classList.toggle('dark', initialTheme === 'dark');

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <LibraryProvider>
      <App />
    </LibraryProvider>
  </AuthProvider>,
);
