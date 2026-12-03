import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { ThemeProvider } from './context/ThemeContext'
import { VisitProvider } from './context/VisitContext'
import Layout from './components/Layout'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import WebDevelopmentPage from './pages/WebDevelopmentPage'
import VideoEditingPage from './pages/VideoEditingPage'
import SocialMediaPage from './pages/SocialMediaPage'
import OtherExperiencePage from './pages/OtherExperiencePage'
import CertificationsPage from './pages/CertificationsPage'
import SkillsResumePage from './pages/SkillsResumePage'
import ContactPage from './pages/ContactPage'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <VisitProvider>
          <BrowserRouter>
            <Layout footer={<Footer />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/web-development" element={<WebDevelopmentPage />} />
                <Route path="/video-editing" element={<VideoEditingPage />} />
                <Route path="/social-media" element={<SocialMediaPage />} />
                <Route path="/other-experience" element={<OtherExperiencePage />} />
                <Route path="/certifications" element={<CertificationsPage />} />
                <Route path="/skills-resume" element={<SkillsResumePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </VisitProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
