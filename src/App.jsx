import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BlueprintGrid from './components/BlueprintGrid'
import Home from './pages/Home'

export default function App() {
  return (
    <>
      <BlueprintGrid />
      <Navbar />
      <main className="page">
        <Home />
      </main>
      <Footer />
    </>
  )
}
