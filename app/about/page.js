"use client";
import Banner from "../../components/Banner/Banner.jsx";
import AboutJourney from "../../components/OurJourney/OurJourney.jsx";
import ServicesSpecialists from "../../components/ServicesSpecialists/SpecialistsSection.jsx";

export default function AboutPage() {
  return (
    <>
      <Banner
        heading1={"आपके स्वास्थ्य के लिए"}
        heading2={"हमारी प्रतिबद्धता"}
        pageTitle={"हमारे बारे में"}
      />
      {/* <Hero/> */}
      <AboutJourney />
      <ServicesSpecialists />
    </>
  );
}
