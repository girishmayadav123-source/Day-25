import "./Home.css";

import hero from "../assets/hero.webp";
import villa from "../assets/villa.webp";
import familyHouse from "../assets/family.jpg";
import apartment from "../assets/modernapartment.jpg";
import agent1 from "../assets/agent1.jpg";
import agent2 from "../assets/agent2.jpg";
import agent3 from "../assets/agent3.jpg";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Dream Home</h1>
          <p>
            Discover the best properties for buying, selling, and renting.
          </p>
          <button>Explore Properties</button>
        </div>

        <div className="hero-image">
          <img src={hero} alt="Dream Home" />
        </div>
      </section>

      {/* Featured Properties */}
      <section className="featured-properties">
        <h2>Featured Properties</h2>

        <div className="property-container">
          <div className="property-card">
            <img src={villa} alt="Luxury Villa" />
            <h3>Luxury Villa</h3>
            <p>📍 Hyderabad</p>
            <h4>₹85 Lakhs</h4>
            <button>View Details</button>
          </div>

          <div className="property-card">
            <img src={familyHouse} alt="Family House" />
            <h3>Family House</h3>
            <p>📍 Kurnool</p>
            <h4>₹70 Lakhs</h4>
            <button>View Details</button>
          </div>

          <div className="property-card">
            <img src={apartment} alt="Modern Apartment" />
            <h3>Modern Apartment</h3>
            <p>📍 Chennai</p>
            <h4>₹65 Lakhs</h4>
            <button>View Details</button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <h2>Why Choose Us</h2>

        <div className="why-container">
          <div className="why-card">
            <h3>Trusted Agency</h3>
            <p>Thousands of happy customers across India.</p>
          </div>

          <div className="why-card">
            <h3>Best Prices</h3>
            <p>Affordable properties with transparent pricing.</p>
          </div>

          <div className="why-card">
            <h3>Prime Locations</h3>
            <p>Properties in the best residential areas.</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <h2>Our Services</h2>

        <div className="services-container">
          <div className="services-card">Buy Properties</div>
          <div className="services-card">Sell Properties</div>
          <div className="services-card">Rent Properties</div>
          <div className="services-card">Property Valuation</div>
          <div className="services-card">Home Loan Assistance</div>
          <div className="services-card">Legal Documentation</div>
        </div>
      </section>

      {/* Agents */}
      <section className="agents">
        <h2>Our Agents</h2>

        <div className="agent-container">
          <div className="agents-card">
            <img src={agent1} alt="Agent 1" />
            <h3>Girishma</h3>
            <p>Senior Property Consultant</p>
          </div>

          <div className="agents-card">
            <img src={agent2} alt="Agent 2" />
            <h3>Harthika</h3>
            <p>Real Estate Advisor</p>
          </div>

          <div className="agents-card">
            <img src={agent3} alt="Agent 3" />
            <h3>Nikhitha</h3>
            <p>Property Specialist</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonial">
        <h2>What Our Clients Say</h2>

        <div className="testimonial-container">
          <div className="testimonial-card">
            <h4>– Sneha</h4>
            <p>
              "Excellent service! We found our dream home within a week."
            </p>
          </div>

          <div className="testimonial-card">
            <h4>– Geetu</h4>
            <p>
              "Professional agents and a smooth property buying experience."
            </p>
          </div>

          <div className="testimonial-card">
            <h4>– Susank</h4>
            <p>
              "Highly recommended for anyone looking for a new home."
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Ready to Find Your Dream Home?</h2>
        <p>Contact our experts today and start your property journey.</p>
        <button>Contact Us</button>
      </section>
    </>
  );
}

export default Home;