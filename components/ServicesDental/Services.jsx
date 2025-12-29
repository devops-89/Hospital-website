import Image from "next/image";
import "./Services.css";
import Pediatric from "@/public/images/Pediatric-Dentistry.jpg";
import Root from "@/public/images/Root-Canal-Therapy.jpg";
import TeethCleaning from "@/public/images/Teeth-Cleaning.jpg";
import TeethWhitening from "@/public/images/Teeth-Whitening.jpg";
import Orthodontics from "@/public/images/Orthodontics.jpg";
import DentalImplants from "@/public/images/Dental-Implants.jpg";
import EmergencyCare from "@/public/images/Emergency-Care.jpg";
import FillingsAndRestorations from "@/public/images/Fillings-and-Restorations.jpg";

const services = [
  {
    title: "गैस्ट्रो रोग उपचार",
    desc: "पेट, आँत और पाचन तंत्र से जुड़ी बीमारियों का आधुनिक एवं वैज्ञानिक उपचार।",
    img: Pediatric,
  },
  {
    title: "चर्म रोग उपचार",
    desc: "त्वचा, कुष्ठ एवं यौन रोगों का विशेषज्ञ इलाज, जैसे सोरायसिस, दाद, खाज, खुजली व मुंहासे।",
    img: Root,
  },
  {
    title: "आयुर्वेदिक चिकित्सा",
    desc: "बाल रोग, स्त्री रोग और ज्वर जैसी समस्याओं का प्राकृतिक व सुरक्षित आयुर्वेदिक उपचार।",
    img: TeethCleaning,
  },
  {
    title: "सामान्य चिकित्सा",
    desc: "बुखार, खांसी, पेट दर्द, उल्टी, दस्त और सामान्य रोगों का प्रभावी इलाज।",
    img: TeethWhitening,
  },
  {
    title: "महिला एवं बाल स्वास्थ्य",
    desc: "महिलाओं और बच्चों से जुड़ी स्वास्थ्य समस्याओं का विशेष और समर्पित उपचार।",
    img: Orthodontics,
  },
  {
    title: "पुरानी बीमारियों का इलाज",
    desc: "शुगर, ब्लड प्रेशर और अन्य दीर्घकालिक रोगों की नियमित निगरानी एवं उपचार।",
    img: DentalImplants,
  },
  {
    title: "24×7 आपातकालीन सेवाएँ",
    desc: "अचानक बीमारी या दुर्घटना की स्थिति में चौबीसों घंटे आपातकालीन सुविधा।",
    img: EmergencyCare,
  },
  {
    title: "भर्ती एवं उन्नत जाँच सुविधा",
    desc: "गंभीर रोगों के लिए भर्ती की सुविधा एवं न्यू डर्मा स्कोपी मशीन द्वारा जाँच।",
    img: FillingsAndRestorations,
  },
];

const ServicesSection = () => {
  return (
    <section className="services-section">
      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <Image
              src={service.img}
              alt={service.title}
              className="service-img"
              width={400} 
              height={200} 
              priority
            />
            <div className="service-content">
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
