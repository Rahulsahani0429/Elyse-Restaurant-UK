import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Menu", "/menu"],
  ["Chef", "/chef"],
  ["Portfolio", "/portfolio"],
  ["Blogs", "/blogs"]
];

const dropdown = [
  ["Reservation", "/reservation"],
  ["Contact", "/contact"],
  ["Private Dining", "/private-dining"],
  ["Events", "/events"]
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <Link className="reservation-link" to="/reservation" onClick={() => setOpen(false)}>
        Reservation
      </Link>

      <Link className="brand" to="/" aria-label="Rasraj Restaurant By Farmacy home" onClick={() => setOpen(false)}>
        <span>Rasraj</span>
        <small>By Farmacy · Jaipur</small>
      </Link>

      <nav className={`nav-links ${open ? "nav-links--open" : ""}`}>
        {links.map(([label, target]) => (
          <NavLink key={label} to={target} onClick={() => setOpen(false)} end={target === "/"}>
            {label}
          </NavLink>
        ))}
        <div className="nav-dropdown">
          <button type="button">
            Pages <ChevronDown size={13} />
          </button>
          <div className="dropdown-menu">
            {dropdown.map(([label, target]) => (
              <NavLink key={label} to={target} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
        {open ? <X size={25} /> : <Menu size={25} />}
      </button>
    </header>
  );
}

export default Navbar;
