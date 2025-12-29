"use client"
import { Phone } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import "./TransformSection.css";
import Image from "next/image";
import DoctorImage from "@/public/images/doctor-image.webp";
import { useRouter } from "next/navigation";

const TransformSection = () => {
  const router = useRouter();
  return (
    <section className="transform-section">
      <div className="transform-container">
        <div className="transform-image">
          <Image src={DoctorImage} alt="Doctor" />
        </div>
        <div className="transform-content">
          <h2>अपना स्वास्थ्य सुरक्षित बनाएं</h2>
          <p>
            देर न करें! अपने स्वास्थ्य का ख्याल रखें और आज ही के. आर. एन. चिकित्सालय में 
            अपॉइंटमेंट बुक करें। हमारे अनुभवी चिकित्सक आपकी व्यक्तिगत और गुणवत्तापूर्ण 
            चिकित्सा सेवा सुनिश्चित करेंगे।
          </p>

          <div className="contact-info">
            <div className="phone-icon">
              <Phone size={30} />
            </div>
            <div>
              <p className="call-label">संपर्क करें</p>
              <div className="contact-no">
                <p className="phone-number"><b>9560497379</b></p>
                <p className="phone-number"><b>9162724570</b></p>
              </div>
            </div>
          </div>

          <button onClick={() => router.push("/contact-us")} className="schedule-btn">
            अपॉइंटमेंट बुक करें <span><ArrowUpRight size={20} /></span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TransformSection;
