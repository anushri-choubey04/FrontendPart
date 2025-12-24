import Hero from '../components/Hero.jsx'
import ServicesGrid from '../components/ServicesGrid.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import Testimonials from '../components/Testimonials.jsx'
import PriceTable from '../components/PriceTable.jsx'

const Home = () => {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <PriceTable compact />
    </>
  )
}
export default Home