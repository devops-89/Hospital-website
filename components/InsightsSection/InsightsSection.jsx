"use client";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./InsightsSection.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function InsightsSection() {
  const router = useRouter();

  const blogs = [
    {
      id: 1,
      date: "5 अक्टूबर, 2025",
      title: "स्वस्थ पाचन के लिए 5 आसान टिप्स",
      desc: "रोजाना अपनाएं ये सरल आदतें और रखें अपने पेट को स्वस्थ और मजबूत।",
      image: "/images/blog1.jpg",
    },
    {
      id: 2,
      date: "4 अक्टूबर, 2025",
      title: "स्वस्थ त्वचा के लिए देखभाल के सुझाव",
      desc: "त्वचा रोगों से बचने और साफ-सुथरी त्वचा बनाए रखने के आसान तरीके।",
      image: "/images/blog2.jpg",
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.topRow}>
        <div className={styles.left}>
          <span className={styles.tag}># स्वास्थ्य सुझाव</span>
          <h2 className={styles.heading}>
            हमारे ब्लॉग से: स्वास्थ्य और देखभाल के <br /> सुझाव
          </h2>
        </div>

        <button
          onClick={() => router.push("/care-services")}
          className={styles.btn}
        >
          सभी सुझाव देखें <ArrowUpRight size={20} />
        </button>
      </div>

      {/* BLOG CARDS */}
      <div className={styles.cardsWrapper}>
        {blogs.map((b) => (
          <div key={b.id} className={styles.card}>
            <Image
              src={b.image}
              alt={b.title}
              width={450}
              height={350}
              className={styles.cardImage}
            />

            <div className={styles.content}>
              <p className={styles.date}>{b.date}</p>
              <h3 className={styles.title}>{b.title}</h3>
              <p className={styles.desc}>{b.desc}</p>

              <Link href="/care-services" className={styles.roundBtn}>
                <ArrowUpRight size={20} color="white" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
