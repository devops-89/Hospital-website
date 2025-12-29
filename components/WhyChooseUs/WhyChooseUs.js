"use client";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./WhyChooseUs.module.css";
import whyChoose1 from "@/public/images/whychooseusteeth.svg";
import whyChoose2 from "@/public/images/whychooseiconstate.svg";
import whyChoose3 from "@/public/images/whychooseiconcare.svg";
import whyChooseus2 from "@/public/images/whychooseus1.webp";

export default function WhyChooseUs() {
  return (
    <section className={styles.section}>
      <div className={styles.topRow}>
        <p className={styles.tag}># क्यों चुनें के. आर. एन. चिकित्सालय</p>
      </div>
      <div className={styles.headingWrapper}>
        <h2 className={styles.heading}>
          हमारे मरीज हमें पसंद करने के <br /> मुख्य कारण
        </h2>
        <div className={styles.certBox}>
          <Image
            src="/images/whychooseicon.svg"
            width={70}
            height={70}
            alt=""
          />
          <div>
            <p className={styles.certTitle}>
              अनुभवी और प्रमाणित चिकित्सक
            </p>
            <a href="/contact-us" className={styles.visitLink}>
              अपनी यात्रा निर्धारित करें <ArrowUpRight size={25} />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.cards}>
        {/* CARD 1 */}
        <div className={styles.card}>
          <div className={styles.iconCircle}>
            <Image src={whyChoose1} width={40} height={40} alt="" />
          </div>

          <h3>अनुभवी और सहानुभूतिपूर्ण चिकित्सक</h3>
          <p>
            हमारे अनुभवी चिकित्सक रोगियों को सावधानीपूर्वक और विशेषज्ञता के साथ उपचार प्रदान करते हैं, जिससे हर विज़िट आरामदायक और प्रभावी होती है।
          </p>
        </div>
        {/* CARD 2 */}
        <div className={styles.card}>
          <div className={styles.iconCircle}>
            <Image src={whyChoose2} width={40} height={40} alt="" />
          </div>

          <h3>उन्नत तकनीक का उपयोग</h3>
          <p>
            हम नवीनतम चिकित्सा तकनीक का उपयोग करते हैं ताकि उपचार सटीक, प्रभावी और आरामदायक हो।
          </p>
        </div>

        {/* CARD 3 */}
        <div className={styles.card}>
          <div className={styles.iconCircle}>
            <Image src={whyChoose3} width={40} height={40} alt="" />
          </div>

          <h3>संपूर्ण परिवार के लिए समग्र देखभाल</h3>
          <p>
            सामान्य जाँच से लेकर विशेष उपचार तक, हम सभी उम्र के रोगियों के लिए उच्च गुणवत्ता वाली सेवाएँ प्रदान करते हैं।
          </p>
        </div>

        {/* RIGHT BIG IMAGE CARD */}
        <div className={styles.imageCard}>
          <Image
            src={whyChooseus2}
            alt="के. आर. एन. चिकित्सालय"
            width={500}
            height={500}
            className={styles.img}
          />
        </div>
      </div>
    </section>
  );
}
