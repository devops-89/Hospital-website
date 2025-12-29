"use client";
import React from "react";
import ContactInfo from "../../components/ContactInfo/ContactInfo";
import ContactForm from "../../components/ContactForm/ContactForm";
import Banner from "../../components/Banner/Banner";

export default function ContactPage() {
  return (
    <>
      <Banner
        heading1={"हमारी"}
        heading2={"मित्रवत टीम से आज ही संपर्क करें"}
        pageTitle={"संपर्क करें"}
      />
      <ContactInfo />
      <ContactForm />
    </>
  );
}
