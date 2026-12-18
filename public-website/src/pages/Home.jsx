import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import HeroSlider from "../sections/HeroSlider";
import BestSellers from "../sections/BestSellers";
import HomeCategories from "../components/HomeCategories/HomeCategories.jsx";
import NewArrivals from "../sections/NewArrivals";
import CustomizationCTA from "../sections/CustomizationCTA";
import Footer from "../components/layout/Footer";
function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <HeroSlider />
        <BestSellers />
         <HomeCategories />
         <NewArrivals/>
      {/* <NewArrivals
    products={newArrivalProducts}
    ProductCard={ProductCard}
/> */}

<CustomizationCTA />

            <Footer />

      
      </main>
    </>
  );
}

export default Home;