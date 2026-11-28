import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';

import { store } from './app/store';
import { router } from './router';
import { GOOGLE_CLIENT_ID } from './config/env';
import { setUnauthorizedHandler } from './services/api';
import { sessionExpired } from './features/auth/authSlice';
import { setAdminUnauthorizedHandler } from './admin/api';
import { adminSessionExpired } from './admin/store/adminAuthSlice';
import './index.css';

// Token pasien kedaluwarsa / tidak valid -> keluar otomatis.
setUnauthorizedHandler(() => {
  if (store.getState().auth.user) {
    store.dispatch(sessionExpired());
    router.navigate('/masuk', { replace: true });
  }
});

// Token admin kedaluwarsa -> keluar dari portal admin saja.
setAdminUnauthorizedHandler(() => {
  if (store.getState().adminAuth.admin) {
    store.dispatch(adminSessionExpired());
    router.navigate('/admin/masuk', { replace: true });
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </GoogleOAuthProvider>
  </React.StrictMode>
);
