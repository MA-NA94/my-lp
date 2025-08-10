import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header, Footer, Maincontent } from '@components'
import Contact from './pages/Contact'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <BrowserRouter>
    <div className="flex flex-col min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<Maincontent />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
      <div>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      <Footer />
    </div>
   </BrowserRouter>
  )
}

export default App
