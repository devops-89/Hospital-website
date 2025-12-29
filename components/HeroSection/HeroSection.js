"use client"
import Image from "next/image";
import Link from "next/link";
import styles from "./HeroSection.module.css";
import LogoBadge from "../LogoBadge/LogoBadge";
import HeroCards from "../HeroCards/HeroCards";
import HeroBg from "@/public/images/hero-bg.webp";
import {useRouter} from "next/navigation";
import { ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  const router = useRouter();
  return (
    <section className={styles.hero}>
      {/* Background Image */}
      <div className={styles.bgImage}>
        <Image
          src={HeroBg}
          alt="के. आर. एन. चिकित्सालय"
          fill
          priority
          className={styles.image}
        />
      </div>
      {/* Overlay Content */}
      <div className={styles.overlay}>
        <div className={styles.container}>
          <p className={styles.tagline}># के. आर. एन. चिकित्सालय</p>
          <h1 className={styles.title}>
            कैंराग्राम में स्थित <br />
            आपका भरोसेमंद <span className={styles.highlight}>स्वास्थ्य केंद्र</span>
          </h1>
          <p className={styles.desc}>
            क्षेत्रीय जनता को समय पर, सुविधाजनक और गुणवत्तापूर्ण स्वास्थ्य सेवाएँ प्रदान करना हमारा लक्ष्य है।
          </p>
          <button onClick={() => router.push("/contact-us")} className={styles.ctaButton}>
            हमसे संपर्क करें
            <ArrowUpRight />
          </button>

          <div className={styles.logoContainer}>
            <LogoBadge />
          </div>
        </div>
      </div>
      <HeroCards />
    </section>
  );
}
