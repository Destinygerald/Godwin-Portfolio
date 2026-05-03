import "../../styles/ui.css";

export function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-logo">GODWIN EFFIONG</div>

      <div className="navbar-socials">
        <span>LinkedIn</span>

        <span>Instagram</span>

        <span>Twitter</span>
      </div>

      <button className="navbar-btn">Get in Touch</button>
    </div>
  );
}
