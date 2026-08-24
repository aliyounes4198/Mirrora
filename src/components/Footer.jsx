import { Link } from "react-router-dom";
import { BUSINESS_CONTACT } from "../api.js";

function Footer() {
  return (
    <footer>
      <span>MIRRORA &copy; {new Date().getFullYear()}</span>
      <span>
        <a href={`tel:${BUSINESS_CONTACT.phone.replace(/\s/g, "")}`} style={{ color: "inherit" }}>
          {BUSINESS_CONTACT.phone}
        </a>
        {" · "}
        <a href={`mailto:${BUSINESS_CONTACT.email}`} style={{ color: "inherit" }}>
          {BUSINESS_CONTACT.email}
        </a>
        {" · "}
        <Link to="/contact" style={{ color: "inherit" }}>
          Contact
        </Link>
      </span>
      <span>Beirut &middot; Mount Lebanon &middot; North Lebanon &middot; South Lebanon &middot; Bekaa</span>
    </footer>
  );
}

export default Footer;
