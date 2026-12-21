
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import ShareContext from './contexAPI/ShareContext.jsx'
import AuthGuard from './contexAPI/AuthGuard.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId="584259009377-pim8tt6eh66qtf911muv1njli3kubtni.apps.googleusercontent.com">
       <ShareContext>
        <AuthGuard>
           <App />
        </AuthGuard>
        
       </ShareContext>
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
