import AppRoutes from './routes/AppRoutes';
import { LanguageProvider } from './LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <AppRoutes />
    </LanguageProvider>
  );
}

export default App;
