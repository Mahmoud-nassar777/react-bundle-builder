import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'
import { BundleProvider } from './context/BundleContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BundleProvider>
      <App />
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 3000,
          style: {
            fontFamily: '"Nunito Sans", sans-serif',
            fontWeight: 600,
          },
        }}
      />
    </BundleProvider>
  </React.StrictMode>
)
