import PricingCards from "../../components/PricingCards/PricingCards.jsx";
import AppointmentSection from "../../components/AppointmentSection/AppointmentSection.jsx";
import TransformSection from "../../components/TransformSection/TransformSection.jsx";
import Banner from "../../components/Banner/Banner.jsx";

export default function Pricing() {
  return (
    <>
      <Banner
        heading1={"गुणवत्तापूर्ण दंत चिकित्सा के लिए"}
        heading2={"पारदर्शी मूल्य निर्धारण"}
        pageTitle={"मूल्य सूच"}
      />

      <PricingCards />
      <AppointmentSection />
    </>
  );
}
