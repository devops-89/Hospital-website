"use client";
import React from "react";
import styles from "./Footer.module.css";
import { ArrowUpRight, Send } from "lucide-react";
import Logo from "@/public/logo.svg";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* LEFT COLUMN  */}
        <div className={styles.company}>
          <div className={styles.footerlogo}>
            <Image src={Logo} size={20} alt="ApexCare Logo" />
          </div>
          <div className={styles.addressBox}>
            <p className={styles.address}>
              अखण्ड ज्योति आँख अस्पताल के नीचे, <br />
              वायरलेस मोड़, कटैया रोड,<br/>
              भोर, गोपालगंज (बिहार)
            </p>
            <div className={styles.copyBox}>
              <p className={styles.copy}>
                © 2025, <span>के. आर. एन. चिकित्सालय</span> <br />
                सर्वाधिकार सुरक्षित।
              </p>
            </div>
          </div>
        </div>

        {/* MIDDLE BOX */}
        <div className={styles.whiteBox}>
          <p className={styles.whiteText}>
            भरोसेमंद और गुणवत्तापूर्ण <br />
            स्वास्थ्य सेवाएँ  <br />
            आपके लिए
          </p>

          <h3 className={styles.phone}>📞 9560497379</h3>
          <h3 className={styles.phone}>📞 9162724570</h3>
          <a className={styles.email} href="mailto:info@apexcare.com">
            info@apexcare.com
          </a>
        </div>

        {/* QUICK LINKS */}
        <div className={styles.links}>
          <h4>त्वरित लिंक</h4>

          <div className={styles.linkGrid}>
            <a href="/about">हमारे बारे में</a>
            <a href="/care-services">सेवा सुविधाएं</a>
            <a href="/pricing">मूल्य सूची</a>
            <a href="/contact-us">संपर्क करें</a>
          </div>
        </div>


        {/* NEWSLETTER
        <div className={styles.newsletter}>
          <h4>Newsletter</h4>
        
          <div className={styles.inputBox}>
            <input type="text" placeholder="Email Address" />
            <button>
              <Send size={18} />
            </button>
          </div> */}
        <div className={styles.socials}>
            <h4>हमसे जुड़ें</h4>
            <div className={styles.socialicons}>
              <div className={styles.icon}>f</div>
              <div className={styles.icon}>𝕏</div>
              <div className={styles.icon}>in</div>
              <div className={styles.icon}>⍟</div>
            </div>
          </div>
        </div>
    </footer> 
  );
}
