import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App, type Page } from './App'

export { donneesStructurees } from './lib/donneesStructurees'

export function rendre(page: Page): string {
  return renderToString(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  )
}
