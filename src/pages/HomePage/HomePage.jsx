import HeroSection from '../../components/home/HeroSection/HeroSection'
import CatalogSection from '../../components/home/CatalogSection/CatalogSection'
import PopularSection from '../../components/home/PopularSection/PopularSection'
import HowToOrderSection from '../../components/home/HowToOrderSection/HowToOrderSection'
import SpecialOccasionSection from '../../components/home/SpecialOccasionSection/SpecialOccasionSection'
import ContactFormSection from '../../components/home/ContactFormSection/ContactFormSection'
import Footer from '../../components/layout/Footer/Footer'

function HomePage() {
  return (
    <>
      <HeroSection />
      <CatalogSection />
      <PopularSection />
      <HowToOrderSection />
      <SpecialOccasionSection />
      <ContactFormSection />
      <Footer />
    </>
  )
}

export default HomePage