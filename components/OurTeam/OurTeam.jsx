"use client";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./OurTeam.module.css";
import Doctor from "@/public/images/doctor.jpg"; 
import { useRouter } from "next/navigation";

export default function OurTeam() {
  const router = useRouter();
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* LEFT TEXT BLOCK */}
        <div className={styles.left}>
          <span className={styles.tag}># हमारी टीम</span>

          <h2 className={styles.heading}>
            अनुभवी और <br /> समर्पित चिकित्सक
          </h2>

          <button onClick={() => router.push("/about")} className={styles.btn}>
            डॉक्टर से मिलें <ArrowUpRight size={18} />
          </button>
        </div>

        {/* RIGHT DOCTOR CARD */}
        <div className={styles.right}>
          <div className={styles.card}>
            <Image src={Doctor} alt="Dr. Vishal R Purohit" className={styles.heroImg} />

            <div className={styles.info}>
              <h3>डॉ. विशाल आर. पुरोहित</h3>
              <p>गैस्ट्रो विशेषज्ञ</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
