import "../styles/Hero.css";
import heroImg from "../assets/bg1.jpg";

const Hero = () => {
  return (
    <section className="hero">
      <img src={heroImg} alt="Menu banner" />
      <div className="hero-text">
        <h1>MENU</h1>
        <p>
         Please take a look at our menu featuring food, drinks, and brunch. If you'd like to place an order, use the "Order Online" button located below the menu.
        </p>
      </div>
    </section>
  );
};

export default Hero;
