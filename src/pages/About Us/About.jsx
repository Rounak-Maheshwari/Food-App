import "./About.css";

function About() {
  return (
    <div className="about-us-container">
      <h1>About Us</h1>
      <p>
        Welcome to <strong className="comp-name">Tomato</strong> - your go-to
        destination for delicious, fresh, and fast food delivered right to your
        doorstep. Our mission is to make your mealtime experience simple,
        enjoyable, and satisfying.
      </p>

      <h2>What We Offer</h2>
      <ul>
        <li>
          A wide selection of dishes across categories like salads, rolls,
          desserts, and more.
        </li>
        <li>Easy-to-use interface to browse and order your favorite meals.</li>
        <li>
          Real-time cart management with quantity updates and promo code
          discounts.
        </li>
        <li>Secure and quick checkout experience.</li>
      </ul>

      <h2>Why Choose Us?</h2>
      <ul>
        <li>
          <strong>Fresh Ingredients:</strong> We partner with trusted vendors to
          ensure top-quality food.
        </li>
        <li>
          <strong>User-Centric Design:</strong> Built with React for a smooth,
          responsive user experience.
        </li>
        <li>
          <strong>Smart Cart:</strong> Our intelligent cart system lets you add,
          remove, and apply coupons effortlessly.
        </li>
        <li>
          <strong>Transparent Pricing:</strong> Know exactly what you're paying
          with detailed subtotals and discounts.
        </li>
      </ul>

      <h2>
        Technologies Behind <span className="comp-name">Tomato</span>
      </h2>
      <p>
        This app is built using <strong>React</strong>, with state management
        handled via the <strong>Context API</strong>. We've used{" "}
        <strong>React Router</strong> for navigation and modern CSS for
        responsive design.
      </p>

      <h2>Contact Us</h2>
      <p>
        Have questions, feedback, or suggestions? We'd love to hear from you!
        Reach out to us at: <br />
        <a href="#">hello@tomato.com</a>
      </p>
    </div>
  );
}

export default About;
