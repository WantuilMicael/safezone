import { BrowserRouter } from 'react-router-dom';

import AuthProvider from './contexts/AuthProvider';
import OccurrencesProvider from './contexts/OccurrencesProvider';
import AppRoutes from './routes';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <OccurrencesProvider>
          <AppRoutes />
        </OccurrencesProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
