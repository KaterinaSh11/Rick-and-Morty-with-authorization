import { createRoot } from 'react-dom/client';
import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./AuthContext.jsx";
import { router } from './router.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <AuthProvider>
      <RouterProvider router={router} />
  </AuthProvider>,
)
