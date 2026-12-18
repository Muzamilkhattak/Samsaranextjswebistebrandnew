"use client";
import React from 'react';
import Link from 'next/link';
import ScheduleConsultForm from '@/app/components/ScheduleConsultForm';
import TestimonialSlider from '@/app/components/TestimonialSlider';

export default function Testimonials() {
  return (
    <main>
      <style dangerouslySetInnerHTML={{__html: `

		@import url('https://fonts.cdnfonts.com/css/novecento-sans-wide');
		.testimonials-header {
			display: block;
		}

		.testimonials-section {
			padding-top: 110px;
			padding-bottom: 50px;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}

		@media (max-width: 840px) {
			.testimonials-section {
				padding-top: 90px;
				padding-bottom: 30px;
				width: 100%;
				box-sizing: border-box;
				overflow-x: hidden;
			}

			.testimonials-section .container {
				padding-left: 15px !important;
				padding-right: 15px !important;
				max-width: 100% !important;
			}

			.testimonial-heading-wrapper {
				gap: 12px;
				margin-bottom: 25px;
				width: 100%;
			}

			.testimonials-header {
				font-size: 24px !important;
				line-height: 1.2 !important;
			}

			.testimonial-rating-badge {
				padding: 6px 16px;
				gap: 8px;
				max-width: 90%;
			}

			.testimonial-rating-score {
				font-size: 30px;
			}

			.testimonial-reviews-count {
				font-size: 11px;
			}

			.testimonial-card-container {
				padding: 0 !important;
				width: 100% !important;
				max-width: 100% !important;
				overflow: hidden !important;
			}

			.testimonial-card {
				padding: 25px 15px 20px !important;
				border-radius: 10px;
				width: 100% !important;
				box-sizing: border-box !important;
			}

			.testimonial-text {
				font-size: 15px !important;
				line-height: 1.55 !important;
				margin-bottom: 20px;
			}

			.testimonial-author-name {
				font-size: 14px;
			}

			.testimonialSwiper {
				padding: 5px 0 !important;
				width: 100% !important;
			}

			.swiper-button-testimonial-prev,
			.swiper-button-testimonial-next {
				width: 40px;
				height: 40px;
				top: 50% !important;
				bottom: auto !important;
				transform: translateY(-50%) !important;
				z-index: 10;
			}

			.swiper-button-testimonial-prev:hover,
			.swiper-button-testimonial-next:hover {
				transform: translateY(-50%) !important;
			}

			.swiper-button-testimonial-prev {
				left: 10px !important;
			}

			.swiper-button-testimonial-next {
				right: 10px !important;
			}
		}

		.testimonial-heading-wrapper {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			gap: 16px;
			margin-bottom: 40px;
		}

		.testimonial-rating-badge {
			display: inline-flex;
			align-items: center;
			gap: 10px;
			background: #ffffff;
			padding: 8px 22px;
			border-radius: 40px;
			box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
			border: 1px solid rgba(0, 68, 56, 0.1);
		}

		.testimonial-rating-score {
			font-family: "novecento-sans", "Novecento sans wide", sans-serif;
			font-size: 38px;
			font-weight: 400;
			line-height: 1;
			color: #004438;
		}

		.testimonial-rating-details {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
		}

		.testimonial-stars-row {
			display: flex;
			align-items: center;
			gap: 3px;
		}

		.testimonial-stars-row img {
			height: 15px;
			width: auto;
		}

		.testimonial-reviews-count {
			font-size: 12px;
			color: #707073;
			margin-top: 2px;
			font-weight: 600;
			text-transform: uppercase;
			letter-spacing: 0.06em;
		}

		/* Sleek Card Layout */
		.testimonial-card-container {
			position: relative;
			padding: 0 10px;
		}

		.testimonial-card {
			background: #ffffff;
			border-radius: 12px;
			padding: 45px 50px 40px;
			box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);
			border-top: 3px solid #004438;
			border-left: 1px solid rgba(0, 0, 0, 0.06);
			border-right: 1px solid rgba(0, 0, 0, 0.06);
			border-bottom: 1px solid rgba(0, 0, 0, 0.06);
			position: relative;
			text-align: center;
		}

		@media (max-width: 840px) {
			.testimonial-card {
				padding: 30px 20px 25px;
			}
		}

		.testimonial-quote-icon {
			width: 36px;
			height: 36px;
			margin: 0 auto 20px;
			opacity: 0.2;
		}

		.testimonial-text {
			font-size: 19px;
			line-height: 1.7;
			color: #333333;
			font-weight: 300;
			margin-bottom: 28px;
			max-width: 820px;
			margin-left: auto;
			margin-right: auto;
		}

		@media (max-width: 840px) {
			.testimonial-text {
				font-size: 16px;
				line-height: 1.6;
			}
		}

		.testimonial-author-name {
			font-size: 16px;
			font-weight: 700;
			color: #004438;
			letter-spacing: 0.04em;
			text-transform: uppercase;
			margin: 0;
		}

		.testimonial-author-divider {
			width: 30px;
			height: 2px;
			background: #b5a596;
			margin: 12px auto 0;
			border: none;
		}

		/* Swiper Controls Custom Styling */
		.testimonialSwiper {
			overflow: visible !important;
			padding: 10px 0 25px 0;
		}

		.swiper-button-testimonial-prev,
		.swiper-button-testimonial-next {
			width: 44px;
			height: 44px;
			border-radius: 50%;
			background: #ffffff;
			border: 1px solid rgba(0, 68, 56, 0.15);
			box-shadow: 0 4px 15px rgba(0, 0, 0, 0.06);
			display: flex;
			align-items: center;
			justify-content: center;
			transition: all 0.3s ease;
			top: 50%;
			transform: translateY(-50%);
		}

		.swiper-button-testimonial-prev:hover,
		.swiper-button-testimonial-next:hover {
			background: #004438;
			border-color: #004438;
		}

		.swiper-button-testimonial-prev:hover img,
		.swiper-button-testimonial-next:hover img {
			filter: brightness(0) invert(1);
		}

		.swiper-button-testimonial-prev {
			left: -20px;
		}

		.swiper-button-testimonial-next {
			right: -20px;
		}
	
      `}} />
      <div>
  <div className="mobile-cta">
    <a href="tel:(954) 688-7255" onClick={() => { if(typeof window !== 'undefined' && (window as any).gtag) (window as any).gtag('event', 'phone_number_click'); }} aria-label="Call Samsara Aesthetics & Wellness on the phone today">(954) 688-7255</a>
    <a href="/contact/"> Appointment</a>
  </div>
  <div className="overlay">
  </div>
  <div className="modal">
    <div className="modal-background" />
    <div className="modal-content">
    </div>
    <button className="modal-close is-large" aria-label="close" />
  </div>
    <TestimonialSlider />
  <section className="pv75 bg-image animate zoomOutBg" style={{ '--bgImage': 'url(/assets/img/bg/marble-green-01.jpg)' } as React.CSSProperties}>
    <div className="container ps75">
      <div className="mw1600">
        <div className="inline-schedule-consult">
          <div className="flexy gap100 block-desktop is-vcentered">
            <div className="flexy-item animate fadeIn text-center">
              <h2 className="ipj-link mb20 title-md white uppercase" id="ipj-consult" data-ipj="Consultation">
                Your Transformation Begins Here</h2>
              <p className="lead accent-color mb20">Start Your Own<br /> Samsara Experience</p>
              <p className="white mw600">After reading patient stories, schedule a consultation to discuss the
                services that may fit your personal goals.</p>
            </div>
            <div className="flexy-item animate fadeIn">
              <ScheduleConsultForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>
    </main>
  );
}
