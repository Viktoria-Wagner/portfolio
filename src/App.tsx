import { BrowserRouter, Route, Routes } from 'react-router'
import { SiteLayout } from './components/layout/SiteLayout'
import { MotionProvider } from './hooks/motion'
import { SmoothScrollProvider } from './hooks/smoothScroll'
import { Home } from './pages/Home'
import { MicroHobbiesCase } from './pages/MicroHobbiesCase'
import { NotFound } from './pages/NotFound'

/** Routes and app-wide providers (motion preferences, smooth scrolling). */
export function App() {
  return (
    <MotionProvider>
      <SmoothScrollProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<SiteLayout />}>
              <Route index element={<Home />} />
              <Route path="projekte/microhobbies" element={<MicroHobbiesCase />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SmoothScrollProvider>
    </MotionProvider>
  )
}
