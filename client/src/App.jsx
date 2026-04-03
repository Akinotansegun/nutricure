import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'

// Layout
import Layout from './components/layout/Layout'

// Pages
import Home        from './pages/Home'
import Diagnosis   from './pages/Diagnosis'
import Remedies    from './pages/Remedies'
import Nutrition   from './pages/Nutrition'
import Conditions  from './pages/Conditions'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0A1A05',
              color:      '#E8F5E0',
              border:     '1px solid rgba(74,124,47,0.4)'
            }
          }}
        />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index                element={<Home />}       />
            <Route path="diagnosis"     element={<Diagnosis />}  />
            <Route path="remedies"      element={<Remedies />}   />
            <Route path="nutrition"     element={<Nutrition />}  />
            <Route path="conditions"    element={<Conditions />} />
          </Route>
        </Routes>
      </Router>
    </QueryClientProvider>
  )
}

export default App