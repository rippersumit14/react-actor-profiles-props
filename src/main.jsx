import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserCard from './UserCard.jsx'  // ✅ Fixed import

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <App />  // ✅ Renders your App with actors
  </StrictMode>
);
