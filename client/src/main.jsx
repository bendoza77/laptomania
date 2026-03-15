import './i18n'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { AuthProviver } from './context/AuthContext.jsx'
import { BrowserRouter } from 'react-router-dom'
import { LaptopProvider } from './context/LaptopContext.jsx'
import './index.css'
import { CartProvider } from './context/Cart.content.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ThemeProvider>
      <AuthProviver>
        <LanguageProvider>
          <LaptopProvider>
            <CartProvider>
              <App />
            </CartProvider>
          </LaptopProvider>
        </LanguageProvider>
      </AuthProviver>
    </ThemeProvider>
  </BrowserRouter>
)
