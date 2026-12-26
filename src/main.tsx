import '@fontsource-variable/inter'
import '@fontsource-variable/montserrat'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App, type Page } from './App'
import './index.css'

const racine = document.getElementById('root')!
const app = (
  <StrictMode>
    <App page={racine.dataset.page as Page} />
  </StrictMode>
)

// Le HTML construit contient déjà la page ; en développement, il est vide.
if (racine.firstElementChild) hydrateRoot(racine, app)
else createRoot(racine).render(app)
