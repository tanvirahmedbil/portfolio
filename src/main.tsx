import './index.css'
import { enhance } from './enhance'

const root = document.getElementById('root')!

// The build ships finished HTML (scripts/prerender.mjs), so visitors never download React.
// The dev server has no such HTML and draws the page first.
if (import.meta.env.DEV && !root.firstElementChild) import('./dev-render').then(m => { m.draw(root); enhance() })
else enhance()
