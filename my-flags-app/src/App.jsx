import Header from './components/Header/Header'
import { useState, useEffect } from 'react'
import Home from './pages/Home/Home'
import CountryDetail from './pages/CountryDetail/CountryDetail'
import { Routes, Route } from 'react-router-dom'

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')

    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => prev === 'light' ? 'dark' : 'light')
  }
  return (
    <main>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/country/:code" element={<CountryDetail />} />
      </Routes>
    </main>
  )
}

export default App
