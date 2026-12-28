
import './App.css'
import About from './components/About'
import Dashboard from './components/Dashboard'
import Features from './components/Features'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'

function App() {
    return (
        <div>
            <Navbar />
            <Hero />
            <Dashboard />
            <Features />
            <About />
            <Footer />
        </div>
    )
}

export default App
