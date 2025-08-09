import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import "./GiftPage.css";

const GiftPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { guestData, attendance } = location.state || {};

  const { ref: headerRef, inView: headerInView } = useInView({
    threshold: 0.3,
  });
  const { ref: paymentRef, inView: paymentInView } = useInView({
    threshold: 0.3,
  });

  useEffect(() => {
    if (!guestData) {
      navigate("/");
    }
    window.scrollTo(0, 0);
  }, [guestData, navigate]);

  if (attendance === "not-attending" ) {
   return (
    <div className="gift-page">
      <div className="container">
        <section className="gift-header" ref={headerRef}>
          <div
            className={`gift-title gradient-overlay ${
              headerInView ? "fade-in" : ""
            }`}
          >
            <h1 className="text-shadow">Wedding Gift</h1>
            <p>
              Your presence is the greatest gift, but if you'd like to
              contribute to our new beginning, we would be deeply grateful.
            </p>
          </div>
        </section>

        <section className="payment-section" ref={paymentRef}>
          <div
            className={`payment-container gradient-overlay ${
              paymentInView ? "scroll-reveal visible" : "scroll-reveal"
            }`}
          >
            <h3>OUR WHICH ACCOUNT</h3>

            <div className="card-info-display fade-in">
              <div className="card-detail">
                <p > SANA NASSAR 03 87 31 87</p>
               
               
              </div>
               </div>
          </div>
        </section>
      </div>
    </div>
  );
              }

  return (
    <div className="gift-page">
      <div className="container">
        <section className="gift-header" ref={headerRef}>
          <div
            className={`gift-title gradient-overlay ${
              headerInView ? "fade-in" : ""
            }`}
          >
            <h1 className="text-shadow">Wedding Gift</h1>
            <p>
              Your presence is the greatest gift, but if you'd like to
              contribute to our new beginning, we would be deeply grateful.
            </p>
          </div>
        </section>

        <section className="payment-section" ref={paymentRef}>
          <div
            className={`payment-container gradient-overlay ${
              paymentInView ? "scroll-reveal visible" : "scroll-reveal"
            }`}
          >
            <h3>OUR WHICH ACCOUNT</h3>

            <div className="card-info-display fade-in">
              <div className="card-detail">
                <p > SANA NASSAR 03 87 31 87</p>
               
               
              </div>
             
              
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GiftPage;
