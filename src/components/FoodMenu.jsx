import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { images, menuItems } from "../data.js";
import Reveal from "./Reveal.jsx";

function FoodMenu() {
  return (
    <section className="food-menu luxury-section" id="menu">
      <Reveal className="section-heading centered">
        <p className="eyebrow">Premium Selections</p>
        <h2>
          Food <em>Menu</em>
        </h2>
      </Reveal>

      <div className="menu-board">
        <img className="menu-orbit" src={images.menuPlate} alt="Small luxury steak plate" />
        <div className="menu-columns">
          {menuItems.map((item, index) => (
            <motion.article
              className="menu-item"
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
            >
              <div className="menu-row">
                <h3>{item.name}</h3>
                <span />
                <strong>{item.price}</strong>
              </div>
              <p>{item.desc}</p>
            </motion.article>
          ))}
        </div>
        <Link className="btn btn-gold" to="/menu">
          View More
        </Link>
      </div>
    </section>
  );
}

export default FoodMenu;
