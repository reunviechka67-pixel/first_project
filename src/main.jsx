import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.css'
import App from './App.jsx'
import '@fortawesome/fontawesome-free/css/all.min.css';
import { ProductProvider } from './hook/ProductContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <ProductProvider>
      <App />
  </ProductProvider>
  </StrictMode>,
)
