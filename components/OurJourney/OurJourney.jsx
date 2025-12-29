"use client";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import "./OurJourney.css";
import Doctorsdiscuss from "@/public/images/meeting-hospital.jpg";
import DoctorXray from "@/public/images/doctor-checking-x-rays.jpg";

export default function AboutJourney() {
  const router = useRouter();
  return (
    <section className="about-journey-section">
      <div className="about-top">
        <div className="about-top-img">
          <Image src={Doctorsdiscuss} alt="Doctors discussing" />
        </div>

        <div className="about-top-card">
          <h3>हमारा उद्देश्य और दृष्टिकोण</h3>
          <p>
            के.आर.एन. चिकित्सालय में हमारा लक्ष्य है क्षेत्रीय जनता को
            समय पर, सुविधाजनक और गुणवत्तापूर्ण स्वास्थ्य सेवाएँ प्रदान करना। 
            हमारे अनुभवी चिकित्सक नवीनतम तकनीकों और उपकरणों का उपयोग करके 
            रोगियों का इलाज करते हैं, ताकि उन्हें दीर्घकालिक स्वास्थ्य लाभ मिल सके।
          </p>
          <div className="new-div-join">
            <div className="about-top">
              <div className="about-top-card1">
                <div className="about-members">
                  <img src="https://i.pravatar.cc/50?img=12" alt="" />
                  <img src="https://i.pravatar.cc/50?img=15" alt="" />
                  <img src="https://i.pravatar.cc/50?img=18" alt="" />
                  <span>5,000+ संतुष्ट मरीज हमारे साथ</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="journey-container">
        <div className="story-left">
          <h2>
            हमारी यात्रा और <br />
            रोगियों के प्रति प्रतिबद्धता
          </h2>
        </div>

        <div className="story-right">
          <p>
            1995 में स्थापित, के.आर.एन. चिकित्सालय का उद्देश्य क्षेत्रीय लोगों को 
            उच्च गुणवत्ता वाली स्वास्थ्य सेवा प्रदान करना रहा है। छोटे क्लिनिक से शुरू होकर 
            यह आधुनिक और समर्पित स्वास्थ्य केंद्र बन गया है, जहाँ अनुभवी चिकित्सक, 
            अत्याधुनिक उपकरण और नवीनतम तकनीक का उपयोग किया जाता है। हमारे सभी प्रयास 
            रोगियों के लिए सुरक्षित, सुविधाजनक और प्रभावी उपचार सुनिश्चित करने के लिए हैं।
          </p>
        </div>
      </div>

      <div className="about-lower">
        <div className="lower-img">
          <Image src={DoctorXray} alt="Doctor checking patient" />
        </div>

        <div className="lower-content">
          <span className="lower-tag"># के.आर.एन. चिकित्सालय</span>
          <h2 className="lower-title">
            आधुनिक सुविधाएँ और <br /> नवीनतम उपकरण
          </h2>

          <p className="lower-desc">
            हमारे चिकित्सालय में अत्याधुनिक तकनीक और आरामदायक वातावरण उपलब्ध हैं, 
            ताकि रोगियों को सटीक निदान, प्रभावी उपचार और सुरक्षित देखभाल सुनिश्चित हो सके। 
          </p>

          <ul className="lower-list">
            <li>डिजिटल जांच और मॉनिटरिंग</li>
            <li>3D इमेजिंग और स्कैनिंग</li>
            <li>विशेषज्ञ चिकित्सक द्वारा निदान</li>
            <li>उन्नत उपकरण और तकनीक</li>
            <li>सुविधाजनक और सुरक्षित वातावरण</li>
          </ul>

          <button
            onClick={() => router.push("/contact-us")}
            className="visit-btn"
          >
            अपॉइंटमेंट बुक करें <ArrowUpRight />
          </button>
        </div>
      </div>
    </section>
  );
}
