import ReactDOM from 'react-dom/client'
import App from './App.js'
import './index.css'

ReactDOM.createRoot(document.getElementById('#root')!).render(
  // el modo estricto ejecuta 2 veces los useeffect :D
    <App />
)

// assetion  not null ( ! )