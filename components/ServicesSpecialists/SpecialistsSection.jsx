import "./SpecialistsSection.css";
import Image from "next/image";
import DrPurohit from "@/public/images/Dr. Sarah Thompson.jpg";
import DrAlam from "@/public/images/Dr. John Smith.jpg";
import DrRai from "@/public/images/Dr. Emily Lee.jpg";
import DrTrahi from "@/public/images/Dr. Askary.jpg";

const specialists = [
  {
    name: "डॉ. विशाल आर. पुरोहित",
    role: "गैस्ट्रो विशेषज्ञ",
    img: DrPurohit
  },
  {
    name: "डॉ. शहनवाज आलम",
    role: "चर्म रोग विशेषज्ञ",
    img: DrAlam,
  },
  {
    name: "डॉ. संतोष कुमार राय",
    role: "आयुर्वेदिक चिकित्सक",
    img: DrRai,
  },
  {
    name: "डॉ. गौरव कुमार त्राही",
    role: "जनरल फिजिशियन",
    img: DrTrahi,
  },
];

const SpecialistsSection = () => {
  return (
    <section className="specialists-section">
      <div className="specialists-header">
        <span className="tag"># विशेषज्ञ चिकित्सक</span>
        <h2>
          मिलिए हमारे <br /> विशेषज्ञों से
        </h2>
      </div>

      <div className="specialists-grid">
        {specialists.map((doc, index) => (
          <div className="specialist-card" key={index}>
            <div className="specialist-img">
              <Image src={doc.img} alt={doc.name} />
            </div>
            <h3>{doc.name}</h3>
            <p>{doc.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpecialistsSection;
