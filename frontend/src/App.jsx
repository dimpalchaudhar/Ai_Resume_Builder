import { Route, Routes } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'
import ThemeToggle from '@/components/layout/ThemeToggle'
import BuilderPage from '@/pages/BuilderPage'
import HomePage from '@/pages/HomePage'
import PreviewPage from '@/pages/PreviewPage'
import TemplatesPage from '@/pages/TemplatesPage'
import SignInPage from '@/pages/SignInPage'
import SignUpPage from '@/pages/SignUpPage'

function App() {
  return (
    <AppShell themeControl={<ThemeToggle />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/builder" element={<BuilderPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/preview" element={<PreviewPage />} />
        <Route path="/auth/sign-in" element={<SignInPage />} />
        <Route path="/auth/sign-up" element={<SignUpPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AppShell>
  )
}

export default App
