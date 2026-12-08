export default function AboutUs() {
  return (
    <section className="page about-page">
      <h1 className="page-title">About Us</h1>

      <div className="about-card">
        <h2 className="about-name">Paradise Nursery</h2>
        <p className="about-founded">
          <strong>Founded:</strong> 2015
        </p>

        <h3 className="about-heading">Our Mission</h3>
        <p className="about-mission">
          Paradise Nursery exists to make thriving indoor gardens simple. We grow
          and source healthy, pesticide-free houseplants and deliver them in the
          exact soil and light conditions they need to flourish &mdash; so every
          home, office and classroom can feel a little closer to a greenhouse.
        </p>

        <h3 className="about-heading">Visit the Greenhouse</h3>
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

        <h3 className="about-heading">Opening Hours</h3>
        <ul className="about-hours">
          <li>Monday &ndash; Friday: 9:00 AM &ndash; 6:00 PM</li>
          <li>Saturday: 9:00 AM &ndash; 4:00 PM</li>
          <li>Sunday: Closed</li>
        </ul>
      </div>
    </section>
  );
}
