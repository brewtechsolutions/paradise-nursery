export default function AboutUs() {
  return (
    <section className="about-us" id="about-us">
      <h2 className="about-us-title">About Us</h2>

      <div className="about-card">
        <h3 className="about-name">Paradise Nursery</h3>
        <p className="about-founded">
          <strong>Founded:</strong> 2015
        </p>

        <h4 className="about-heading">Our Mission</h4>
        <p className="about-mission">
          Paradise Nursery exists to make thriving indoor gardens simple. We grow
          and source healthy, pesticide-free houseplants and deliver them in the
          exact soil and light conditions they need to flourish &mdash; so every
          home, office and classroom can feel a little closer to a greenhouse.
        </p>

        <h4 className="about-heading">Visit the Greenhouse</h4>
        <address className="about-contact">
          Paradise Nursery
          <br />
          128 Garden Lane, Green Valley
          <br />
          Kuala Lumpur, 55100
          <br />
          Malaysia
          <br />
          <a href="mailto:hello@paradisenursery.example">hello@paradisenursery.example</a>
          <br />
          <a href="tel:+60355550142">+60 3-5555-0142</a>
        </address>

        <h4 className="about-heading">Opening Hours</h4>
        <ul className="about-hours">
          <li>Monday &ndash; Friday: 9:00 AM &ndash; 6:00 PM</li>
          <li>Saturday: 9:00 AM &ndash; 4:00 PM</li>
          <li>Sunday: Closed</li>
        </ul>
      </div>
    </section>
  );
}
