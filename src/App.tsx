import { useLayoutEffect } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { resetSmoothScroll, useSmoothScroll } from './hooks/useSmoothScroll'
import { ScrollTrigger } from './lib/gsap'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { WorksPage } from './pages/WorksPage'

function ScrollToTop() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    resetSmoothScroll()

    let innerRaf = 0
    const outerRaf = requestAnimationFrame(() => {
      resetSmoothScroll()
      if (pathname === '/' || pathname.startsWith('/work/')) {
        innerRaf = requestAnimationFrame(() => {
          ScrollTrigger.refresh()
        })
      }
    })

    return () => {
      cancelAnimationFrame(outerRaf)
      cancelAnimationFrame(innerRaf)
    }
  }, [pathname])

  return null
}

function AppShell() {
  useSmoothScroll()

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/work/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ScrollToTop />
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
