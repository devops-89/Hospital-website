"use client";
import { useState } from "react";
import Image from "next/image";
import AppointmentImage from "@/public/images/appointment.webp";
import styles from "./AppointmentSection.module.css";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

export default function AppointmentSection() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    appointmentDate: "",
    appointmentTime: "",
    phoneNumber: "",
    appointmentNote: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", form);
    alert("Form Data Submitted Successfully");
    setForm({
      name: "",
      email: "",
      appointmentDate: "",
      appointmentTime: "",
      phoneNumber: "",
      appointmentNote: "",
    });
    router.push("/appointment");
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* LEFT FORM AREA */}
        <div className={styles.left}>
          <span className={styles.tag}># अपॉइंटमेंट बुकिंग</span>
          <h2 className={styles.heading}>
            सरल और तेज़ <br /> अपॉइंटमेंट बुकिंग
          </h2>
          <form className={styles.AppointmentForm} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <input
                  type="text"
                  name="name"
                  placeholder="पूरा नाम *"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="ईमेल *"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <input
                  type="date"
                  name="appointmentDate"
                  placeholder="अपॉइंटमेंट की तारीख *"
                  value={form.appointmentDate}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <input
                  type="time"
                  name="appointmentTime"
                  placeholder="अपॉइंटमेंट का समय *"
                  value={form.appointmentTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <div className={styles.formGroup}>
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="फ़ोन नंबर *"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <div className={styles.formGroup}>
                <textarea
                  name="appointmentNote"
                  placeholder="अपॉइंटमेंट नोट *"
                  value={form.appointmentNote}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className={styles.formBtn}>
                अपनी जगह सुरक्षित करें <ArrowUpRight />
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT IMAGE */}
        <div className={styles.right}>
          <div className={styles.imageBox}>
            <Image
              src={AppointmentImage}
              alt="चिकित्सक"
              width={600}
              height={650}
              className={styles.heroImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
