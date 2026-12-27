import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

export const draw = (root: HTMLElement) => flushSync(() => createRoot(root).render(<App />))
