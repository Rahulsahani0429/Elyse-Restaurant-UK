import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Home, UtensilsCrossed } from "lucide-react";

function NotFound() {
  return (
    <motion.div
      className="notfound-page"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Background glow */}
      <div className="notfound-bg" aria-hidden="true">
        <div className="notfound-orb notfound-orb--1" />
        <div className="notfound-orb notfound-orb--2" />
      </div>

      <div className="notfound-content">
        {/* 404 Display */}
        <motion.div
          className="notfound-number"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          404
        </motion.div>

        <motion.div
          className="notfound-icon"
          initial={{ opacity: 0, rotate: -20 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <UtensilsCrossed size={40} />
        </motion.div>

        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          Elyse Restaurant · Page Not Found
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
        >
          This Table<br /><em>Doesn't Exist</em>
        </motion.h1>

        <motion.p
          className="notfound-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          The page you're looking for has moved, been removed, or never existed.
          Let us guide you back to the dining room.
        </motion.p>

        <motion.div
          className="notfound-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
        >
          <Link to="/" className="btn btn-gold">
            <Home size={16} /> Return Home
          </Link>
          <Link to="/menu" className="btn">
            View Our Menu
          </Link>
          <Link to="/reservation" className="btn">
            Reserve Table
          </Link>
        </motion.div>

        {/* Decorative gold rule */}
        <motion.div
          className="notfound-rule"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
}

export default NotFound;
