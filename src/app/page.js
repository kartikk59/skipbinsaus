import Header from "../components/Header";
import PriceComparison from "../components/PriceComparison";
import InteractiveBins from "../components/InteractiveBins";
import Services from "../components/Services";
import Benefits from "../components/Benefits";
import Testimonials from "../components/Testimonials";
import CallToBook from "../components/CallToBook";
import Location from "../components/Location";
import Footer from "../components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <PriceComparison />
      <InteractiveBins />
      <Services />
      <Benefits />
      <Testimonials />
      <CallToBook />
      <Location />
      <Footer />
    </>
  );
}
