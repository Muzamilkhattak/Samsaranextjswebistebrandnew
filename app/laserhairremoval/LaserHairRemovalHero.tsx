"use client";

import React, { useState } from "react";
import TestimonialSlider from "@/app/components/TestimonialSlider";
import styles from "./laserhairremoval.module.css";

const BOOKING_URL =
  "https://samsaraaestheticswellness.myaestheticrecord.com/online-booking";

const HERO_BULLETS = [
  "Integrated cooling for comfort",
  "No downtime, back to your day right away",
  "Personalized skin assessment every visit",
];

const TREATMENT_AREAS = [
  "Underarms",
  "Legs",
  "Bikini / Brazilian",
  "Upper Lip & Face",
  "Arms",
  "Back & Chest",
  "Stomach",
  "Neck & Shoulders",
];

const WHY_CHOOSE_CARDS = [
  {
    stat: "200+",
    heading: "Verified Client Reviews",
    subtext: "Trusted across Plantation and South Florida",
  },
  {
    stat: "5-Star",
    heading: "Patient Rating",
    subtext: "Backed by hundreds of verified client experiences",
  },
  {
    stat: "25+",
    heading: "Years Medical Experience",
    subtext: "Physician-led team of aesthetic & wellness specialists",
  },
  {
    stat: "100%",
    heading: "Personalized Care",
    subtext: "Tailored Triton laser plans crafted for your skin goals",
  },
];

const WHY_GET_FEATURES = [
  {
    title: "Latest Triton® Technology",
    description:
      "Treatments are powered by our state-of-the-art Triton system with multi-wavelength emission, designed for comfort, precision, and long-lasting hair reduction.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <line x1="8" y1="20" x2="16" y2="20" />
        <line x1="12" y1="16" x2="12" y2="20" />
      </svg>
    ),
  },
  {
    title: "Personalized Skin Assessment",
    description:
      "Every appointment begins with an individualized consultation assessing your skin type, hair tone, and goals so every pulse is calibrated for what your skin needs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <line x1="20" y1="20" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    title: "Experienced, Caring Team",
    description:
      "Our physician-led medical and aesthetic team brings over 25 years of medical expertise with a dedicated focus on patient comfort and smooth, reliable results.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

const LASER_FAQS = [
  {
    question: "Is Laser Hair Removal painful?",
    answer:
      "Modern Laser Hair Removal technology, like the Triton system we use, is designed for maximum comfort. Most patients describe the sensation as a mild pinch or snapping feeling, which is typically well-tolerated. The equipment also includes cooling mechanisms to soothe the skin during the procedure.",
  },
  {
    question: "How many sessions are typically needed for optimal results?",
    answer:
      "Hair grows in cycles, and laser treatment is most effective during the active growth phase. Because of this, multiple sessions are required to target all hair follicles. Most patients achieve optimal results after 6 to 8 sessions, spaced several weeks apart depending on the treatment area.",
  },
  {
    question: "Is Laser Hair Removal safe for all skin types?",
    answer:
      "Yes, the advanced Triton technology used at our clinic features simultaneous emission of multiple wavelengths, making it safe and highly effective for a wide range of skin types and hair tones. During your consultation, we will assess your skin to ensure the safest approach.",
  },
  {
    question: "Is there any downtime after a Laser Hair Removal session?",
    answer:
      "There is virtually no downtime following a session. You can immediately return to your normal daily activities. You may experience some mild redness or sensitivity in the treated area, similar to a light sunburn, but this typically resolves within a few hours to a day.",
  },
  {
    question: "Are the results of Laser Hair Removal permanent?",
    answer:
      "Laser Hair Removal provides long-lasting hair reduction. While it significantly reduces hair growth and many patients experience permanent hair loss in the treated areas, occasional maintenance sessions may be needed over time due to hormonal changes or natural hair cycles.",
  },
  {
    question: "Is Laser Hair Removal suitable for facial hair removal?",
    answer:
      "Absolutely. Laser Hair Removal is highly precise and is a safe, effective option for removing unwanted facial hair on the upper lip, chin, jawline, and sideburns without damaging the surrounding delicate skin.",
  },
];

export default function LaserHairRemovalHero() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };
  const handlePhoneClick = () => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "phone_number_click");
    }
  };

  return (
    <main className={styles.pageMain}>
      <section className={styles.heroSection} aria-labelledby="laser-hero-heading">
        <div className={styles.heroContainer}>
          <div className={styles.heroGrid}>
            {/* Left Column: Reviews, Headline, Copy, Checklist, Dual CTAs */}
            <div className={styles.heroContent}>
              <div className={styles.reviewHeader} aria-label="Rated 5.0 out of 5 from over 200 client reviews">
                <div className={styles.reviewStars} aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <svg key={star} viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.376 2.453a1 1 0 00-.364 1.118l1.287 3.967c.3.921-.755 1.688-1.54 1.118l-3.377-2.453a1 1 0 00-1.175 0l-3.377 2.453c-.784.57-1.838-.197-1.539-1.118l1.287-3.967a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.288-3.967z" />
                    </svg>
                  ))}
                </div>
                <span className={styles.reviewText}>
                  <strong className={styles.reviewScore}>5.0</strong> from 200+ client reviews
                </span>
              </div>

              <h1 id="laser-hero-heading" className={styles.heroTitle}>
                <span className={styles.heroTitleLine}>Smooth skin,</span>
                <span className={styles.heroTitleAccent}>without the shave.</span>
              </h1>

              <p className={styles.heroDescription}>
                Triton laser hair removal in Plantation, FL. Comfortable, precise, and safe for a wide range of skin types.
              </p>

              <ul className={styles.heroChecklist}>
                {HERO_BULLETS.map((bullet) => (
                  <li key={bullet} className={styles.heroCheckItem}>
                    <span className={styles.checkIcon} aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="2.5 8.5 6 12 13.5 4" />
                      </svg>
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.heroActions}>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimary}
                >
                  Book Now
                </a>

                <a
                  href="tel:(954) 688-7255"
                  onClick={handlePhoneClick}
                  className={styles.btnSecondary}
                  aria-label="Call Samsara Aesthetics and Wellness at 954-688-7255"
                >
                  Call Now · (954) 688-7255
                </a>
              </div>
            </div>

            {/* Right Column: Dual Side-by-Side Photo Cards (Before & After) */}
            <div className={styles.heroMediaWrap}>
              <div className={styles.dualCardsGrid}>
                {/* Left Card: Before */}
                <div className={styles.photoCard}>
                  <img
                    src="/assets/img/beforeandafterresults/laser-hair-removal-before.webp"
                    alt="Before Triton Laser Hair Removal Treatment"
                    className={styles.cardImage}
                  />
                  <div className={styles.cardBadge}>
                    <span>Before</span>
                  </div>
                </div>

                {/* Right Card: After */}
                <div className={styles.photoCard}>
                  <img
                    src="/assets/img/beforeandafterresults/laser-hair-removal-after.webp"
                    alt="After Triton Laser Hair Removal Treatment (Session 3 of 6, Underarms)"
                    className={styles.cardImage}
                  />
                  <div className={`${styles.cardBadge} ${styles.cardBadgeAfter}`}>
                    <span>
                      After · Session 3 of 6<span className={styles.badgeSep}>, </span>
                    </span>
                    <span className={styles.badgeArea}>underarms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Areas Strip */}
      <section className={styles.areasSection} aria-label="Popular Treatment Areas">
        <div className={styles.heroContainer}>
          <div className={styles.areasWrap}>
            {TREATMENT_AREAS.map((area) => (
              <span key={area} className={styles.areaPill}>
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Why Choose Samsara MedSpa */}
      <section className={styles.whySection} aria-labelledby="why-choose-samsara-heading">
        <div className={styles.heroContainer}>
          <h2 id="why-choose-samsara-heading" className={styles.whyTitle}>
            Why Choose Samsara MedSpa
          </h2>
          <div className={styles.whyGrid}>
            {WHY_CHOOSE_CARDS.map((card) => (
              <div key={card.heading} className={styles.whyCard}>
                <p className={styles.whyStat}>{card.stat}</p>
                <h3 className={styles.whyCardHeading}>{card.heading}</h3>
                <p className={styles.whyCardSub}>{card.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Laser Hair Removal Before & After */}
      <section className={styles.beforeAfterSection} aria-labelledby="lhr-before-after-heading">
        <div className={styles.heroContainer}>
          <div className={styles.beforeAfterDivider}>
            <div className="ledger-list">
              <article className="rowA" data-category="laser">
                <div className="ba-plain">
                  <div className="ba-photo-box">
                    <img
                      src="/assets/img/beforeandafterresults/laser-hair-removal-before.webp"
                      alt="Before Laser Hair Removal"
                    />
                    <span className="ba-tag before-tag">Before</span>
                  </div>
                  <div className="ba-photo-box">
                    <img
                      src="/assets/img/beforeandafterresults/laser-hair-removal-after.webp"
                      alt="After Laser Hair Removal"
                    />
                    <span className="ba-tag after-tag">After</span>
                  </div>
                </div>

                <div className="ledger-info">
                  <h2 id="lhr-before-after-heading" className="ledger-title">
                    Laser Hair Removal Before &amp; After
                  </h2>
                  <div className="ledger-meta-chips">
                    <span className="meta-chip">
                      <span className="meta-chip-label">Area:</span>
                      <span className="meta-chip-val">Underarms</span>
                    </span>
                    <span className="meta-chip">
                      <span className="meta-chip-label">Timeline:</span>
                      <span className="meta-chip-val">Session 3 of 6</span>
                    </span>
                  </div>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button box-shadow-smooth ledger-btn"
                  >
                    Book This Treatment{" "}
                    <img
                      className="arrow"
                      src="/assets/img/_defaults/arrow-right-white.svg"
                      alt="arrow right icon"
                    />
                  </a>
                </div>

                <div className="ledger-timeline-col">
                  <div className="timeline-badge-card">
                    <div className="timeline-badge-header">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span>Timeline</span>
                    </div>
                    <div className="timeline-badge-value">Session 3 of 6</div>
                    <div className="timeline-badge-area">Underarms</div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Why Get Your Laser Hair Removal at Samsara MedSpa */}
      <section className={styles.whyGetSection} aria-labelledby="why-get-lhr-heading">
        <div className={styles.heroContainer}>
          <h2 id="why-get-lhr-heading" className={styles.whyGetTitle}>
            Why Get Your Laser Hair Removal at Samsara MedSpa
          </h2>
          <div className={styles.whyGetGrid}>
            {WHY_GET_FEATURES.map((feature) => (
              <div key={feature.title} className={styles.whyGetCard}>
                <div className={styles.whyGetIcon}>{feature.icon}</div>
                <h3 className={styles.whyGetCardTitle}>{feature.title}</h3>
                <p className={styles.whyGetCardText}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Patient Testimonials Slider */}
      <div className={styles.testimonialsBand}>
        <TestimonialSlider />
      </div>

      {/* Section 5: Laser Hair Removal FAQs */}
      <section className={styles.faqSection} id="faqs" aria-labelledby="lhr-faqs-heading">
        <div className={styles.heroContainer}>
          <div className={styles.faqHeader}>
            <p className={styles.faqEyebrow}>Laser Hair Removal</p>
            <h2 id="lhr-faqs-heading" className={styles.faqTitle}>
              Frequently Asked Questions
            </h2>
          </div>

          <div className={styles.faqAccordion}>
            {LASER_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `lhr-faq-panel-${idx}`;
              return (
                <div
                  key={faq.question}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`}
                >
                  <button
                    type="button"
                    className={styles.faqTrigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(idx)}
                  >
                    <span>{faq.question}</span>
                    <span className={styles.faqPlus} aria-hidden="true">
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                        <line x1="10" y1="3" x2="10" y2="17" />
                        <line x1="3" y1="10" x2="17" y2="10" />
                      </svg>
                    </span>
                  </button>
                  <div id={panelId} className={styles.faqPanel}>
                    <div className={styles.faqPanelInner}>
                      <p className={styles.faqAnswer}>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Ready to Get Started CTA */}
      <section className={styles.ctaReadySection} aria-labelledby="lhr-cta-heading">
        <div className={styles.ctaReadyOverlay} aria-hidden="true" />
        <div className={`container ${styles.ctaReadyInner}`}>
          <div className={styles.ctaGoldRuleTop} aria-hidden="true" />
          <h2 id="lhr-cta-heading" className={styles.ctaReadyHeading}>
            Ready to get started?
          </h2>
          <p className={styles.ctaReadyText}>
            If you&apos;re looking to enhance your skin&apos;s health and appearance, consider visiting our clinic for a skin booster treatment.
          </p>
          <a
            aria-label="Book Now at Samsara Aesthetics & Wellness"
            className={`button light box-shadow-smooth ${styles.ctaReadyButton}`}
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (typeof window !== "undefined" && (window as any).gtag) {
                (window as any).gtag("event", "cta_book_now_click");
              }
            }}
          >
            Book Now
            <img
              alt="arrow right"
              src="/assets/img/_defaults/arrow-right-highlight.svg"
              className={styles.ctaReadyArrow}
            />
          </a>
          <div className={styles.ctaGoldRuleBottom} aria-hidden="true" />
        </div>
      </section>
    </main>
  );
}
