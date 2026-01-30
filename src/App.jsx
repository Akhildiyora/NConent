import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import ShopArt from './Pages/ShopArt'
import About from './Pages/About'
import RAM from './Pages/RAM'
import Contact from './Pages/Contact'
import CategoryPage from './Components/CategoryPage'
import ArtworkPage from './Components/ArtworkPage'

function App() {
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:title" element={<CategoryPage />} />
          <Route path="/:title/:name" element={<ArtworkPage/>} />
          <Route path="/shop-art" element={<ShopArt />} />
          <Route path="/about" element={<About />} />
          <Route path="/ram" element={<RAM />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  )
}

export default App
