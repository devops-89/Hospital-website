import "./PricingCards.css";
import { FaArrowRight } from "react-icons/fa"

const PricingCards = () => {
  return (
    <section className="pricing-cards-section">
      <div className="pricing-card light">
        <h3 className="card-title">सामान्य चिकित्सा <br/> सेवाएँ</h3>
        <ul className="card-list">
          <li><span>सामान्य जाँच एवं परामर्श</span><span>$75</span></li>
          <li><span>दाँतों की सफ़ेदी (क्लिनिक में)</span><span>$150</span></li>
          <li><span>एक्स-रे एवं जाँच</span><span>$50</span></li>
          <li><span>दाँत भरना (टूथ कलर)</span><span>$80</span></li>
        </ul>
        <button className="book-btn">
          अभी बुक करें <FaArrowRight />
        </button>
      </div>

      <div className="pricing-card dark">
        <h3 className="card-title" style={{ color: "white" }}>
          उन्नत उपचार <br/> सेवाएँ
        </h3>
        <ul className="card-list">
          <li><span>रूट कैनाल उपचार</span><span>$75</span></li>
          <li><span>डेंटल इम्प्लांट</span><span>$150</span></li>
          <li><span>दाँतों के ब्रेसेस</span><span>$50</span></li>
          <li><span>अक्ल दाँत निकालना</span><span>$80</span></li>
        </ul>
        <button className="book-btn dark-btn">
          अभी बुक करें <FaArrowRight />
        </button>
      </div>

      <div className="pricing-card light">
        <h3 className="card-title">बाल चिकित्सा एवं आपात सेवाएँ</h3>
        <ul className="card-list">
          <li><span>बाल रोग परामर्श</span><span>$75</span></li>
          <li><span>आपातकालीन चिकित्सा सेवा</span><span>$150</span></li>
          <li><span>फ्लोराइड उपचार</span><span>$50</span></li>
          <li><span>परिवार जाँच पैकेज (3 सदस्य)</span><span>$80</span></li>
        </ul>
        <button className="book-btn">
          अभी बुक करें <FaArrowRight />
        </button>
      </div>
    </section>
  );
};

export default PricingCards;
