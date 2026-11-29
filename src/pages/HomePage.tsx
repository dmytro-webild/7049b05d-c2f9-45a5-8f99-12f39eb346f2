import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import MetricsPlusCount from "@/components/sections/metrics/MetricsPlusCount";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Grand Hotel"
          script="Sanctuary"
          labelLeft="Quiet address"
          labelRight="City center"
          marquee={[
            "High ceilings",
            "Private balconies",
            "24h concierge"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/still-life-spa_23-2148000417.jpg?_wi=1"
          imageAlt="indoor pool with palm trees"
          cta={{
            text: "Reserve a suite",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Our Story"
          label="Over 10 years of quality landscaping services"
          placeTitle="Reyes Landscaping LLC"
          description="At Reyes Landscaping LLC, we've been providing top-quality landscaping services for over 10 years. Our founder, Jose, started the business in Northern Colorado and has since grown it into one of the most respected landscaping companies in the area. We believe you the client comes first from our initial meeting, through the design process and to final completion."
          note="Passionate about creating beautiful outdoor spaces"
          items={[
            {
              imageSrc: "https://img1.wsimg.com/isteam/ip/747426d0-2924-46ec-ba65-7017a220b1bd/2021-10-08%20(1).webp?_wi=2",
              imageAlt: "Reyes Landscaping LLC project work"
            },
            {
              imageSrc: "https://img1.wsimg.com/isteam/ip/747426d0-2924-46ec-ba65-7017a220b1bd/87169582_1208308962713207_3301113504383107072_.jpg?_wi=2",
              imageAlt: "Reyes Landscaping LLC professional landscape team"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Penthouse Suite",
              description: "Top floor suite with a private terrace and city views. From $850 a night.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-woman-having-lunch-with-her-husband-talking-him-dining-table_637285-10457.jpg",
              imageAlt: "friends having drinks on terrace"
            },
            {
              title: "Deluxe King Room",
              description: "Spacious bedroom with dedicated workspace and soaking tub. From $420 a night.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-romantic-breakfast-bed-arrangement_23-2150927738.jpg",
              imageAlt: "breakfast tray on bed"
            },
            {
              title: "Junior Suite",
              description: "Corner suite featuring double aspect light and custom walnut desk. From $310 a night.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-black-woman-carrying-laptop-walking-into-room-ready-begin-remote-work-african_482257-135038.jpg",
              imageAlt: "woman carrying laptop into room"
            },
            {
              title: "Wellness Spa",
              description: "Thermal baths, sauna rituals, and signature treatments for complete relaxation.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-spa_23-2148000417.jpg?_wi=2",
              imageAlt: "indoor pool with palm trees"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/woman-relaxing-spa_23-2148001079.jpg"
          imageAlt="Woman relaxing in spa"
          cta={{
            text: "Reserve a suite",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="metrics-plus-count" data-webild-section="MetricsPlusCount" data-webild-section-id="MetricsPlusCount-1" data-section="metrics-plus-count">
        <MetricsPlusCount
          title="Built for comfort"
          ariaLabel="Key performance metrics for Grand Hotel"
          items={[
            {
              value: 5,
              suffix: "★",
              label: "Official star rating"
            },
            {
              value: 150,
              suffix: "",
              label: "Bespoke luxury suites"
            },
            {
              value: 99,
              suffix: "%",
              label: "Direct return rate"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "The quietest rooms in the central city. The concierge had our dinner reservation sorted immediately.",
              name: "Lauren Bennett",
              role: "Frequent guest"
            },
            {
              quote: "Breakfast on the terrace was the highlight of our stay. Impeccable service and total quiet.",
              name: "Abigail Murphy",
              role: "Weekend guest"
            },
            {
              quote: "Unmatched attention to lighting and textiles. It truly feels like a refined private residence.",
              name: "Ethan Turner",
              role: "Regular guest"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/roses-wine-glass-ice-bucket-wooden-table-restaurant_23-2147891158.jpg"
          imageAlt="Roses; wine glass and ice bucket on wooden table in restaurant"
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Before you arrive"
          script="Arrival info"
          ariaLabel="Frequently asked questions about staying at Grand Hotel"
          items={[
            {
              title: "WHAT IS THE CHECK-IN TIME?",
              description: "Check-in begins at 3:00 PM. Early arrival is accommodated based on suite availability."
            },
            {
              title: "ARE PETS ALLOWED IN SUITES?",
              description: "We welcome dogs up to 15 kg in our Junior and Deluxe suites for a single fee of $50 per stay."
            },
            {
              title: "IS BREAKFAST INCLUDED WITH MY STAY?",
              description: "Full hot breakfast is served daily from 7:00 AM to 11:00 AM and is included with all suite bookings."
            },
            {
              title: "WHAT ARE THE FRONT DESK HOURS?",
              description: "Our desk is open 24 hours daily at 742 Grand Avenue to assist you with any request."
            },
            {
              title: "WHAT IS THE CHECK-OUT TIME?",
              description: "Check-out time is 11:00 AM. Late departure may be arranged directly with our reception team."
            }
          ]}
          cta={{
            text: "Contact reception",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Reserve Your Stay"
          script="Concierge"
          options={[
            "Suite Reservation",
            "Private Dining",
            "Concierge Inquiry"
          ]}
          submitText="Send Inquiry"
          labels={{
            name: "Full Name",
            email: "Email Address",
            enquiry: "Inquiry Type",
            message: "Message",
            sending: "Sending...",
            sent: "Sent",
            thanks: "Thank you, our concierge will reply shortly."
          }}
        />
      </div>
    </>
  );
}
