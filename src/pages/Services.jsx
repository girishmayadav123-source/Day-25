import "./Services.css";

export default function Services() {
  const services = [
    {
      title: "Property Buying",
      icon: "🏡",
      description:
        "Find your dream home with expert guidance, verified property listings, and smooth documentation.",
      features: [
        "Verified Property Listings",
        "Home Loan Assistance",
        "Legal Documentation",
        "Property Inspection",
      ],
    },
    {
      title: "Property Selling",
      icon: "💰",
      description:
        "Sell your property quickly with professional marketing, accurate pricing, and trusted buyers.",
      features: [
        "Free Property Valuation",
        "Professional Marketing",
        "Buyer Screening",
        "Negotiation Support",
      ],
    },
    {
      title: "Rental Solutions",
      icon: "🔑",
      description:
        "Whether you're looking to rent or lease your property, we make the process simple and secure.",
      features: [
        "Rental Property Search",
        "Tenant Verification",
        "Lease Agreement Support",
        "Property Management",
      ],
    },
  ];

  return (
    <section className="services-page">
      <div className="services-header">
        <h1>Our Real Estate Services</h1>
        <p>
          We provide reliable buying, selling, and rental solutions to make
          your real estate journey smooth and stress-free.
        </p>
      </div>

      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>

            <h2>{service.title}</h2>

            <p>{service.description}</p>

            <ul>
              {service.features.map((feature, i) => (
                <li key={i}>✔ {feature}</li>
              ))}
            </ul>

            <button>Learn More</button>
          </div>
        ))}
      </div>

      <div className="why-us">
        <h2>Why Choose Our Agency?</h2>

        <div className="why-grid">
          <div className="why-card">
            <h3>Trusted Agents</h3>
            <p>
              Experienced professionals dedicated to helping you make the best
              property decisions.
            </p>
          </div>

          <div className="why-card">
            <h3>Verified Listings</h3>
            <p>
              Every property is carefully verified for authenticity and legal
              compliance.
            </p>
          </div>

          <div className="why-card">
            <h3>Transparent Process</h3>
            <p>
              Honest pricing, complete documentation, and no hidden charges.
            </p>
          </div>

          <div className="why-card">
            <h3>24/7 Support</h3>
            <p>
              Our team is always available to answer your questions and guide
              you through every step.
            </p>
          </div>
        </div>
      </div>

      <div className="service-cta">
        <h2>Ready to Find Your Perfect Property?</h2>
        <p>
          Contact our real estate experts today and let us help you buy, sell,
          or rent with confidence.
        </p>

        <button>Contact Us</button>
      </div>
    </section>
  );
}