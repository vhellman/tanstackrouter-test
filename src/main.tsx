
/* // Import the generated route tree
import { routeTree } from './routeTree.gen'

// Create a new router instance
const router = createRouter({ routeTree })

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
} */
import React from 'react'
import ReactDOM from 'react-dom/client'
import "./index.css"

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <div>Jag tror det mesta är förberett här.</div>
    <div>[ta bort det här när du har satt upp routern]</div>
  </React.StrictMode>,
)
