
import Hero from './section/Hero'
import Showcase from './section/Showcase'
import NavBar from './components/NavBar'
import Logosection from './section/LogoSection'
import FeatureCards from './section/FeatureCards'
import Expericence from './section/Expericence'
import TechStack from './section/TechStack'
import Testimonials from './section/Testimonials'
import Contact from './section/COntact'
import Footer from './section/Footer'

const App = () => {
  return (
    <>
      <NavBar/>
    <Hero/>
    <Showcase/>
    {/* <Logosection/> */}
    <FeatureCards/>
    <Expericence/>
    <TechStack/>
    {/* <Testimonials/> */}
    <Contact/>
    <Footer/>
    </>
    
  )
}

export default App