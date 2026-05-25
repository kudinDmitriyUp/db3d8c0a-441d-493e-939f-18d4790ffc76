import { routes } from "@/routes";
import NavbarCentered from "@/components/ui/NavbarCentered";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import FeaturesAlternatingSplit from "@/components/sections/features/FeaturesAlternatingSplit";
import ContactCta from "@/components/sections/contact/ContactCta";
import FooterSimple from "@/components/sections/footer/FooterSimple";

const ServicesPage = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <NavbarCentered
        logo="Brand"
        navItems={routes.map((r) => ({ name: r.label, href: r.path }))}
        ctaButton={{ text: "Get Started", href: "/contact" }}
      />
      <main className="flex-grow">
        <HeroSplit
          tag="Our Services"
          title="Empowering Your Vision with Expert Solutions"
          description="We provide comprehensive services designed to elevate your business and achieve your strategic goals with precision and innovation."
          primaryButton={{ text: "Explore Services", href: "/services#list" }}
          secondaryButton={{ text: "Contact Us", href: "/contact" }}
          imageSrc="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />

        <FeaturesAlternatingSplit
          tag="What We Offer"
          title="Tailored Services for Every Need"
          description="From initial consultation to ongoing support, our services are crafted to deliver measurable results and sustainable growth."
          items={[
            {
              title: "Strategy & Consulting",
              description: "Develop robust strategies and gain expert insights to navigate complex challenges and seize new opportunities.",
              imageSrc: "https://images.unsplash.com/photo-1552664730-d307ca884994?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            },
            {
              title: "Development & Implementation",
              description: "Build cutting-edge solutions and seamlessly integrate them into your existing infrastructure for maximum impact.",
              imageSrc: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            },
            {
              title: "Support & Optimization",
              description: "Ensure peak performance with continuous monitoring, proactive maintenance, and ongoing optimization services.",
              imageSrc: "https://images.unsplash.com/photo-1581092676839-a17897284729?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            },
          ]}
        />

        <ContactCta
          title="Ready to Transform Your Business?"
          description="Connect with our team today to discuss your unique needs and discover how our services can drive your success."
          primaryButton={{ text: "Get a Free Consultation", href: "/contact" }}
          secondaryButton={{ text: "Learn More", href: "/about" }}
        />
      </main>
      <FooterSimple
        logo="Brand"
        links={routes.map((r) => ({ name: r.label, href: r.path }))}
        socialLinks={[
          { name: "Twitter", href: "#", icon: "🐦" },
          { name: "LinkedIn", href: "#", icon: "💼" },
          { name: "Facebook", href: "#", icon: "📘" },
        ]}
        copyright="© 2024 Brand. All rights reserved."
      />
    </div>
  );
};

export default ServicesPage;