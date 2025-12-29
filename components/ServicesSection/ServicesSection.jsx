"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./ServicesSection.module.css";
import { useRouter } from "next/navigation";

export default function ServicesSection() {
  const router = useRouter();
  const services = [
    {
      id: 1,
      title: "विशेषज्ञ डॉक्टर",
      image: "/images/services/teethcleaning.jpg",
    },
    {
      id: 2,
      title: "24×7 इमरजेंसी सेवाएँ",
      image: "/images/services/teethwhitening.jpg",
    },
    {
      id: 3,
      title: "महिला, पुरुष और बच्चों की बीमारियों का उपचार",
      image: "/images/services/orthodontics.jpg",
    },
    {
      id: 4,
      title: "भर्ती की सुविधा उपलब्ध",
      image: "/images/services/dentalimplants.jpg",
    },
    {
      id: 5,
      title: "न्यू डर्मा स्कोपी मशीन द्वारा त्वचा रोग उपचार",
      image: "/images/services/emergencycare.jpg",
    },
    {
      id: 6,
      title: "समग्र स्वास्थ्य सेवाएँ",
      image: "/images/services/filling.jpg",
    },
  ];

  const [active, setActive] = useState(0);
  const [animate, setAnimate] = useState(false);

  const handleSelect = (index) => {
    setAnimate(true);
    setActive(index);
    setTimeout(() => setAnimate(false), 300);
  };

  return (
    <section className={styles.section}>
      <div className={styles.topRow}>
        <p className={styles.tag}># सेवाएँ</p>
      </div>
      <div className={styles.headingWrapper}>
        <h2 className={styles.heading}>
          क्षेत्रीय जनता के लिए <br /> पूर्ण स्वास्थ्य देखभाल
        </h2>
        <button
          onClick={() => router.push("/care-services")}
          className={styles.moreBtn}
        >
          और जानें <ArrowUpRight size={18} />
        </button>
      </div>
      <div className={styles.wrapper}>
        {/* LEFT LIST */}
        <div className={styles.left}>
          {services.map((s, i) => (
            <div
              key={i}
              className={`${styles.serviceItem} ${
                active === i ? styles.active : ""
              }`}
              onClick={() => handleSelect(i)}
            >
              <span className={styles.number}>
                {String(s.id).padStart(2, "0")}
              </span>
              <span>{s.title}</span>
            </div>
          ))}
        </div>

        {/* RIGHT IMAGE + TESTIMONIAL */}
        <div className={styles.right}>
          <div className={styles.imageWrapper}>
            <div
              className={`${styles.imageBox} ${
                animate ? styles.fade : styles.show
              }`}
            >
              <Image
                src={services[active].image}
                alt="सेवा"
                fill
                className={styles.heroImg}
              />
            </div>
          </div>

          <div className={styles.testimonial}>
            <p className={styles.quote}>
              “बेहतरीन स्वास्थ्य सेवा अनुभव! <br />
              सहायक स्टाफ और <br />
              सुविधाजनक और सुरक्षित उपचार।” 
            </p>

            <div className={styles.avatars}>
              <Image src="/images/client1.png" width={45} height={45} alt="" />
              <Image src="/images/client2.png" width={45} height={45} alt="" />
              <Image src="/images/client3.png" width={45} height={45} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
