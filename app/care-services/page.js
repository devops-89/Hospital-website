import TransformSection from "../../components/TransformSection/TransformSection.jsx";
import SpecialistsSection from "../../components/ServicesSpecialists/SpecialistsSection.jsx";
import ServicesSection from "../../components/ServicesDental/Services.jsx";
import PricingCards from "../../components/PricingCards/PricingCards.jsx";
import Banner from "../../components/Banner/Banner.jsx";

export default function CareServices() {
  return (
    <>
      <Banner
        heading1={"के. आर. एन. चिकित्सालय में"}
        heading2={"विशेषज्ञ चिकित्सा सेवाएँ उपलब्ध"}
        pageTitle={"सेवाएँ"}
      />
      <ServicesSection />
      <SpecialistsSection />
    </>
  );
}
