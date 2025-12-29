"use client";
import Image from "next/image";
import HappyPatient from "@/public/images/happypatient.webp";
import styles from "./SuccessStory.module.css";

export default function SuccessStory() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* LEFT CARD */}
        <div className={styles.leftCard}>
          <span className={styles.tag}># सफलता की कहानी</span>

          <p className={styles.cardText}>
            के. आर. एन. चिकित्सालय में मेरा अनुभव अद्भुत रहा! अनुभवी डॉक्टर और सुलभ उपचार।
          </p>

          <div className={styles.profile}>
            <p className={styles.name}>राहुल कुमार</p>
            <p className={styles.role}>– गैस्ट्रो रोग मरीज</p>
          </div>
        </div>

        {/* CENTER IMAGE */}
        <div className={styles.centerImage}>
          <Image
            src={HappyPatient}
            alt="संतुष्ट मरीज"
            className={styles.heroImg}
          />
        </div>

        {/* RIGHT QUOTE */}
        <div className={styles.rightText}>
          <div className={styles.quoteIcon}>❞</div>

          <p className={styles.bigText}>
            मेरी स्वास्थ्य यात्रा के दौरान यहाँ का इलाज बहुत ही पेशेवर और देखभालपूर्ण था। डॉक्टरों की टीम ने मुझे बेहतर स्वास्थ्य दिया और मैं पूरी तरह संतुष्ट हूँ।
          </p>

          <div className={styles.userInfo}>
            <Image src={HappyPatient} alt="" className={styles.userImg} />

            <div>
              <p className={styles.userName}>सोनिया वर्मा</p>
              <p className={styles.userJob}>चर्म रोग मरीज</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
