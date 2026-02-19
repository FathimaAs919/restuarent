import "../styles/AppetizersSection.css";
import food from '../assets/food1.jpg'
import food1 from '../assets/food2.jpg'
import food2 from '../assets/food3.jpg'
const AppetizersSection = () => {
  return (
    <section className="appetizers-section">
      <div className="container">

        {/* Decorative corner images */}
        <img
          src={food}
          alt="Decor Top Left"
          className="decor top-left"
        />
        <img
          src={food1}
          alt="Decor Top Right"
          className="decor top-right"
        />
        <img
          src={food2}
          alt="Decor Bottom Left"
          className="decor bottom-left"
        />

        {/* SECTION TITLE */}
        <h2 className="section-title">
          <span className="line" />
          APPETIZERS
          <span className="line" />
        </h2>

        {/* MENU GRID */}
        <div className="menu-grid">
          <div className="menu-column">
            <MenuItem
              name="FRIED RED SNAPPER BITES"
              price="18"
              desc="Deep fried red snapper served with a house made Cajun remoulade."
            />
            <MenuItem
              name="FIRE CRACKER SALMON"
              price="16"
              desc="Broiled Cajun salmon bites topped with bang bang sauce."
            />
            <MenuItem
              name="OXTAIL PIZZA"
              price="24"
              desc="Smoked oxtail with sweet chili base, mozzarella & peppers."
            />
            <MenuItem
              name="WHOLE WINGS"
              price="12"
              desc="3 buttermilk battered fried wings."
            />
          </div>

          <div className="menu-column">
            <MenuItem
              name="CORN RIBS"
              price="12"
              desc="Grilled corn ribs tossed in sweet chili sauce."
            />
            <MenuItem
              name="LAMB CHOPS"
              price="26"
              desc="Garlic and rosemary marinated lamb chops."
            />
            <MenuItem
              name="FRIED CAULIFLOWER"
              price="10"
              desc="Buttermilk battered fried cauliflower."
            />
            <MenuItem
              name="CRAB CAKE"
              price="24"
              desc="Jumbo lump crab cake with Cajun remoulade."
            />
          </div>
        </div>

        {/* SALADS SECTION */}
<div className="salads-container">
  <div className="salads-section">
    <h3 className="salads-title">SALADS</h3>
    <p className="salads-sub">Option to add protein</p>

    <div className="salads-items">
      <div className="salad-item">
        <span>HOUSE SALAD</span>
        <span className="dots" />
        <span className="price">$6</span>
      </div>

      <div className="salad-item">
        <span>CAESAR SALAD</span>
        <span className="dots" />
        <span className="price">$8</span>
      </div>
    </div>
  </div>
</div>


      </div>
    </section>
  );
};

const MenuItem = ({ name, price, desc }) => (
  <div className="menu-item">
    <div className="menu-title">
      <span className="item-name">{name}</span>
      <span className="dots" />
      <span className="price">${price}</span>
    </div>
    <p className="description">{desc}</p>
  </div>
);

export default AppetizersSection;
