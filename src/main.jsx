import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import NavBar from './NavBar.jsx'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="max-w-xl sm:max-w-xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-5xl relative left-1/2 transform -translate-x-1/2">
      <NavBar />
      <App />
    </div>
  </StrictMode>
);

