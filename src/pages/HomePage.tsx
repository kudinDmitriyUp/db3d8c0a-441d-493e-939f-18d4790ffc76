import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesBento from '@/components/sections/features/FeaturesBento';
import HeroBrand from '@/components/sections/hero/HeroBrand';
import PricingHighlightedCards from '@/components/sections/pricing/PricingHighlightedCards';
import SocialProofMarquee from '@/components/sections/social-proof/SocialProofMarquee';
import TestimonialQuoteCards from '@/components/sections/testimonial/TestimonialQuoteCards';
import { Cloud, Flame, Wind } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="home" data-section="home">
    <SectionErrorBoundary name="home">
          <HeroBrand
      brand="ComfortCo HVAC"
      description="Your trusted partner for superior heating, ventilation, and air conditioning services. Experience ultimate comfort and efficiency year-round."
      primaryButton={{
        text: "Schedule Service",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Learn More",
        href: "#about",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-heat-pump-outside-home_23-2149250262.jpg?_wi=1"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutMediaOverlay
      tag="About Us"
      title="Keeping Your Home Comfortable, Always."
      description="With over 20 years of experience, ComfortCo HVAC is dedicated to providing top-tier heating, cooling, and air quality solutions. Our certified technicians deliver prompt, reliable service with a focus on your satisfaction and long-term home comfort."
      primaryButton={{
        text: "Our Story",
        href: "#",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/repairmen-taking-apart-hvac-system_482257-92028.jpg?_wi=1"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesBento
      tag="Our Services"
      title="Comprehensive HVAC Solutions for Every Need"
      description="From installation to emergency repairs, our expert team ensures your HVAC systems run flawlessly, providing perfect indoor climate control and air quality."
      features={[
        {
          title: "AC Installation & Repair",
          description: "Expert installation of new air conditioning systems and prompt, efficient repairs for all major brands.",
          bentoComponent: "icon-text-marquee",
          centerIcon: Cloud,
          marqueeTexts: [
            "Install",
            "Repair",
            "Maintain",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-spiral-circle-set_23-2150342601.jpg",
          imageAlt: "air conditioning system icon",
        },
        {
          title: "Heating System Services",
          description: "Reliable furnace and boiler installation, maintenance, and repair to keep you warm all winter.",
          bentoComponent: "icon-text-marquee",
          centerIcon: Flame,
          marqueeTexts: [
            "Furnace",
            "Boiler",
            "Heat Pump",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-heat-pump-outside-home_23-2149250262.jpg?_wi=2",
          imageAlt: "air conditioning system icon",
        },
        {
          title: "Indoor Air Quality",
          description: "Solutions for cleaner, healthier air, including humidifiers, dehumidifiers, and advanced air filtration.",
          bentoComponent: "icon-text-marquee",
          centerIcon: Wind,
          marqueeTexts: [
            "Filtration",
            "Humidify",
            "Purify",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/repairmen-taking-apart-hvac-system_482257-92028.jpg?_wi=2",
          imageAlt: "air conditioning system icon",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="plans" data-section="plans">
    <SectionErrorBoundary name="plans">
          <PricingHighlightedCards
      tag="Maintenance Plans"
      title="Ensure Peak Performance & Longevity"
      description="Choose a plan that fits your needs to keep your HVAC system running efficiently, extend its lifespan, and prevent costly breakdowns."
      plans={[
        {
          tag: "Essential",
          price: "$199/year",
          description: "Basic preventative maintenance for peace of mind.",
          features: [
            "Annual tune-up",
            "Priority scheduling",
            "10% off repairs",
            "Filter replacement",
          ],
          primaryButton: {
            text: "Select Essential",
            href: "#contact",
          },
        },
        {
          tag: "Premium",
          price: "$349/year",
          description: "Our most popular plan for complete system care.",
          features: [
            "Two annual tune-ups (heating & cooling)",
            "Priority scheduling & dispatch",
            "15% off repairs & parts",
            "Extended warranty on new parts",
            "Indoor air quality check",
          ],
          highlight: "Recommended",
          primaryButton: {
            text: "Select Premium",
            href: "#contact",
          },
        },
        {
          tag: "Ultimate",
          price: "$499/year",
          description: "Maximum coverage and savings for total comfort.",
          features: [
            "Two annual tune-ups & deep cleaning",
            "Front-of-line priority & emergency service",
            "20% off repairs & parts",
            "No diagnostic fees",
            "Whole-home air quality assessment",
            "Smart thermostat optimization",
          ],
          primaryButton: {
            text: "Select Ultimate",
            href: "#contact",
          },
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialQuoteCards
      tag="What Our Clients Say"
      title="Trusted by Homeowners Across the Region"
      description="Hear directly from our satisfied customers about their experiences with ComfortCo HVAC's reliable service and exceptional results."
      testimonials={[
        {
          name: "Sarah J.",
          role: "Homeowner, Springfield",
          quote: "ComfortCo HVAC installed our new furnace quickly and efficiently. The team was professional, clean, and explained everything clearly. Our home has never been cozier!",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-man_23-2148514859.jpg",
        },
        {
          name: "Michael L.",
          role: "Small Business Owner",
          quote: "We rely on ComfortCo for all our commercial AC maintenance. Their preventative service has saved us from costly downtime, and their response time is unmatched.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-working-travel-agency_52683-136439.jpg",
        },
        {
          name: "Emily R.",
          role: "Property Manager",
          quote: "As a property manager, I need reliable partners. ComfortCo HVAC consistently delivers, handling repairs and installations across multiple units with professionalism and expertise.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-happy-workmates-showing-thumbs-up_1098-1817.jpg",
        },
        {
          name: "David K.",
          role: "Family Resident, Oakwood",
          quote: "Our old AC broke down in summer, and ComfortCo was there the same day. They fixed it fast and fairly. Excellent service from start to finish!",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-businessman-showing-thumb-up_1262-3024.jpg",
        },
        {
          name: "Jessica M.",
          role: "New Home Buyer",
          quote: "They helped us understand our new home's HVAC system and recommended a great maintenance plan. Feeling confident and comfortable with ComfortCo!",
          imageSrc: "http://img.b2bpic.net/free-photo/family-spending-time-together-home_23-2149032159.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="social-proof" data-section="social-proof">
    <SectionErrorBoundary name="social-proof">
          <SocialProofMarquee
      tag="Trusted Certifications"
      title="Quality & Professionalism You Can Rely On"
      description="We are proud to be recognized by leading industry organizations and partner with top manufacturers."
      names={[
        {
          src: "http://img.b2bpic.net/free-photo/certified-warranty-guarantee-insurance-assurance-concept_53876-127984.jpg",
          alt: "NATE Certified",
        },
        {
          src: "http://img.b2bpic.net/free-photo/3d-environment-project-scene_23-2148896044.jpg",
          alt: "Energy Star Partner",
        },
        {
          src: "http://img.b2bpic.net/free-vector/gradient-patented-label-collection_23-2149733574.jpg",
          alt: "Local Chamber of Commerce",
        },
        {
          src: "http://img.b2bpic.net/free-vector/summer-sales-badges_1057-799.jpg",
          alt: "Carrier Factory Authorized Dealer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/multi-racial-builders-handshaking-outdoors-wearing-uniform-talking-about-new-glass-building-working-poject-city-infrastructure_1157-50877.jpg",
          alt: "BBB Accredited",
        },
        {
          src: "http://img.b2bpic.net/free-photo/3d-syrian-flag-emblem-eight-pointed-star-shape_187299-49275.jpg",
          alt: "Angi Certified",
        },
        {
          src: "http://img.b2bpic.net/free-photo/person-creating-roof-house-with-his-hands_23-2148301712.jpg",
          alt: "HomeAdvisor Screened & Approved",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="Got Questions?"
      title="Frequently Asked Questions"
      description="Find answers to common inquiries about our HVAC services, maintenance, and scheduling."
      items={[
        {
          question: "How often should I have my HVAC system serviced?",
          answer: "We recommend professional HVAC maintenance twice a year: once in the spring for your AC, and once in the fall for your heating system. This ensures optimal performance and efficiency.",
        },
        {
          question: "What's the typical lifespan of an HVAC system?",
          answer: "With proper maintenance, a typical HVAC system can last 10-15 years. Furnaces may last up to 20 years, while AC units often last 10-12 years.",
        },
        {
          question: "Why is my AC blowing warm air?",
          answer: "This could be due to several reasons, including low refrigerant levels, a dirty condenser coil, a malfunctioning thermostat, or a blocked air filter. It's best to call a technician for diagnosis.",
        },
        {
          question: "How can I improve my indoor air quality?",
          answer: "Improving indoor air quality can involve regular filter changes, using advanced air purifiers, humidifiers or dehumidifiers, and ensuring proper ventilation.",
        },
        {
          question: "Do you offer emergency HVAC services?",
          answer: "Yes, we understand that HVAC emergencies can happen anytime. We offer 24/7 emergency repair services to get your system back up and running as quickly as possible.",
        },
        {
          question: "What areas do you serve?",
          answer: "We proudly serve the greater [Your City/Region] area. Please contact us to confirm service availability in your specific location.",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactSplitForm
      tag="Contact Us"
      title="Get Your Free HVAC Quote Today!"
      description="Ready for reliable comfort? Fill out the form below to schedule a service, request a quote, or ask any questions you have. Our team will get back to you promptly."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone Number",
        },
        {
          name: "serviceType",
          type: "text",
          placeholder: "Type of Service Needed",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
        required: true,
      }}
      buttonText="Send Message"
      imageSrc="http://img.b2bpic.net/free-photo/medical-checklist_23-2147612230.jpg"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
