"use client";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./meet-doctor.module.css";
import bgImage from "@/public/images/About-meet.svg";
import about1 from "@/public/images/About-meet1.webp";
import { useRouter } from "next/navigation";

export default function AboutSection() {
  const router = useRouter();
  return (
    <section className={styles.section}>
      <div className={styles.wrapper}>
        {/* LEFT SIDE TEXT */}
        <div className={styles.left}>
          <p className={styles.tag}># के. आर. एन. चिकित्सालय</p>

          <h2 className={styles.heading}>
            आपका भरोसेमंद <br /> स्वास्थ्य केंद्र
          </h2>
          <p className={styles.desc}>
            के. आर. एन. चिकित्सालय में हम सुनिश्चित करते हैं कि सभी मरीजों को समय पर, सुविधाजनक और गुणवत्तापूर्ण स्वास्थ्य सेवा मिले। हमारा अनुभवी चिकित्सकों का दल नवीनतम तकनीकों और एक मैत्रीपूर्ण वातावरण के साथ आपकी देखभाल करता है।
          </p>
          <button onClick={() => router.push("/contact-us")} className={styles.doctorBtn}>
            चिकित्सक से मिलें <ArrowUpRight size={20} />
          </button>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className={styles.bgImageWrapper}>
          <Image src={bgImage} alt="चिकित्सक" className={styles.bgImage} />
        </div>
        <div className={styles.right}>
          <Image
            src={about1}
            alt="चिकित्सक"
            className={styles.heroImage}
          />
        </div>
      </div>
    </section>
  );
}
