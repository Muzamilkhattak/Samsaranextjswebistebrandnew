"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './HolidayPromosSection.module.css';

type TabKey = 'A' | 'B' | 'C';

const BOOKING_URL = 'https://samsaraaestheticswellness.myaestheticrecord.com/online-booking';

export default function HolidayPromosSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('A');

  return (
    <section className={styles.section} aria-labelledby="holiday-promos-heading">
      <div className={styles.inner}>
        {/* Header */}
        <div className={styles.header}>
          <h2 id="holiday-promos-heading" className={styles.heading}>
            <span className={styles.headingHoliday}>Holiday</span>{' '}
            <span className={styles.headingPromos}>Promos</span>
          </h2>
          <div className={styles.eyebrowWrap}>
            <span aria-hidden="true" className={styles.eyebrowLine} />
            <span className={styles.eyebrowText}>Exclusive savings for all Samsara patients</span>
            <span aria-hidden="true" className={styles.eyebrowLine} />
          </div>
          <p className={styles.lead}>
            Seasonal pricing on our most-loved treatments, available to new and existing patients.
          </p>
        </div>

        {/* Main Card */}
        <div className={`${styles.mainCard} ${styles.cardShadow}`}>
          {/* Left Featured Offer Panel */}
          <div className={styles.featuredPanel}>
            <div className={styles.featuredEyebrow}>Featured offer</div>
            <h3 className={styles.featuredTitle}>Platinum HydraFacial</h3>
            <p className={styles.featuredSub}>Includes Red Light Therapy</p>
            <div className={styles.featuredPrice}>$220</div>
            <div className={styles.featuredCompare}>
              <span className={styles.featuredReg}>Regular $315</span>
              <span aria-hidden="true" className={styles.featuredDivider} />
              <span className={styles.featuredSave}>Save $95</span>
            </div>
            <Link
              href={BOOKING_URL}
              className={`${styles.btn} ${styles.btnLight} ${styles.cardShadow}`}
              style={{ marginTop: '12px' }}
            >
              Book now <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Right Tabbed Offers Panel */}
          <div className={styles.offersPanel}>
            <div className={styles.tabs} role="tablist" aria-label="Holiday promo categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'A'}
                className={`${styles.pill} ${activeTab === 'A' ? styles.pillActive : styles.pillInactive}`}
                onClick={() => setActiveTab('A')}
              >
                Treatment packages
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'B'}
                className={`${styles.pill} ${activeTab === 'B' ? styles.pillActive : styles.pillInactive}`}
                onClick={() => setActiveTab('B')}
              >
                Injectables
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'C'}
                className={`${styles.pill} ${activeTab === 'C' ? styles.pillActive : styles.pillInactive}`}
                onClick={() => setActiveTab('C')}
              >
                Massage &amp; more
              </button>
            </div>

            {activeTab === 'A' && (
              <div role="tabpanel">
                <p className={styles.tabLabel}>25% off packages</p>
                <div className={styles.row}>
                  <div className={styles.rowTitle}>3 Deluxe HydraFacials</div>
                  <span className={styles.reg}>$825</span>
                  <span className={styles.price}>$619</span>
                </div>
                <div className={styles.row}>
                  <div className={styles.rowTitle}>3 SkinPen Microneedling</div>
                  <span className={styles.reg}>$750</span>
                  <span className={styles.price}>$563</span>
                </div>
                <div className={styles.row}>
                  <div className={styles.rowTitle}>Laser Hair Removal, Small Area (6)</div>
                  <span className={styles.reg}>$720</span>
                  <span className={styles.price}>$540</span>
                </div>
                <div className={styles.row}>
                  <div className={styles.rowTitle}>Laser Hair Removal, Medium Area (6)</div>
                  <span className={styles.reg}>$960</span>
                  <span className={styles.price}>$720</span>
                </div>
                <div className={`${styles.row} ${styles.rowLast}`}>
                  <div className={styles.rowTitle}>IPL Full Face (3)</div>
                  <span className={styles.reg}>$1,350</span>
                  <span className={styles.price}>$1,013</span>
                </div>
              </div>
            )}

            {activeTab === 'B' && (
              <div role="tabpanel">
                <p className={styles.tabLabel}>Injectable offers</p>
                <div className={styles.row}>
                  <div className={styles.rowTitle}>Botox®</div>
                  <span className={styles.reg}>$13/unit</span>
                  <span className={styles.price}>
                    $11<span className={styles.priceUnit}>/unit</span>
                  </span>
                </div>
                <div className={styles.row}>
                  <div className={styles.rowTitle}>Xeomin®</div>
                  <span className={styles.reg}>$10/unit</span>
                  <span className={styles.price}>
                    $9<span className={styles.priceUnit}>/unit</span>
                  </span>
                </div>
                <div className={styles.row}>
                  <div className={styles.rowTitle}>
                    Jeuveau®
                    <div className={styles.rowSub}>Qualifying treatment, every 90 days</div>
                  </div>
                  <span className={styles.price}>$40 off</span>
                </div>
                <div className={styles.row}>
                  <div className={styles.rowTitle}>
                    Dermal Filler, 1 Syringe
                    <div className={styles.rowSubGold}>Save $75</div>
                  </div>
                  <span className={styles.reg}>$700</span>
                  <span className={styles.price}>$625</span>
                </div>
                <div className={`${styles.row} ${styles.rowLast}`}>
                  <div className={styles.rowTitle}>
                    Dermal Filler, 2 Syringes
                    <div className={styles.rowSubGold}>Save $175</div>
                  </div>
                  <span className={styles.reg}>$1,400</span>
                  <span className={styles.price}>$1,225</span>
                </div>
              </div>
            )}

            {activeTab === 'C' && (
              <div role="tabpanel">
                <p className={styles.tabLabel}>25% off massage packages</p>
                <div className={styles.row}>
                  <div className={styles.rowTitle}>
                    3 Swedish Massages
                    <div className={styles.rowSub}>60 minutes each</div>
                  </div>
                  <span className={styles.reg}>$420</span>
                  <span className={styles.price}>$315</span>
                </div>
                <div className={`${styles.row} ${styles.rowLast}`}>
                  <div className={styles.rowTitle}>
                    Individual Services
                    <div className={styles.rowSub}>
                      Including chemical peels, massages and other qualifying treatments
                    </div>
                  </div>
                  <span className={styles.price}>15% off</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer CTA */}
        <div className={styles.footer}>
          <p className={styles.footerText}>
            <span className={styles.footerTitle}>And more</span>
            <br />
            Ask our team about additional holiday savings not listed above.
          </p>
          <div className={styles.footerActions}>
            <Link
              href={BOOKING_URL}
              className={`${styles.btn} ${styles.btnPrimary} ${styles.cardShadow}`}
            >
              Book now <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
