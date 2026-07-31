import "../../styles/ui.css";
import { useState } from "react";
import { CiMail } from "react-icons/ci";
import { BsX } from "react-icons/bs";
import { IoCaretUp, IoCaretDown } from "react-icons/io5";
import { IoIosSend } from "react-icons/io";
import { ThemeButton } from "../ui/themeButton";

function Socials({ icon, link, label }) {
  return (
    <a href={link || "#"} className="socials">
      <div>{icon}</div>
      <div>{label}</div>
    </a>
  );
}
// Converts to Contact Form

export function Navbar() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    price_range: "",
    service: "",
    message: ""
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isTriggered, setIsTriggered] = useState(false);
  const [hideNav, setHideNav] = useState(false);

  function handleFormChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function toggleDropdown() {
    setDropdownOpen(!dropdownOpen);
  }

  function openContactForm() {
    setIsTriggered(true);

    const timeout = setTimeout(() => {
      setHideNav(true);
    }, 600);

    return () => clearTimeout(timeout);
  }

  function closeContactForm() {
    setHideNav(false);

    // // Add the exit animation
    // const navbarContainer = document.querySelector(".navbar");

    // const anim_timeout = setTimeout(() => {
    //   // navbarContainer.classList.add("nav-exit");
    // }, 600);

    const timeout = setTimeout(() => {
      // navbarContainer.classList.remove("nav-exit");
      setIsTriggered(false);
    }, 1200);

    return () => {
      // clearTimeout(anim_timeout);
      clearTimeout(timeout);
    };
  }

  function elementClass(not_triggerd_class_arr, triggerd_class_arr) {
    return `${not_triggerd_class_arr.join(" ")} ${isTriggered && triggerd_class_arr.join(" ")}`;
  }

  function selectClick(arg = 0) {
    const options = ["Motion Design", "Video Edit", "Visual Direction"];
    setFormData({ ...formData, service: options[arg] });
    setDropdownOpen(false);
  }

  return (
    <div className={elementClass(["navbar"], ["navbar-contact"])}>
      {!hideNav ? (
        <>
          <div className={elementClass(["navbar-logo"], ["navbar-hidden"])}>
            GODWIN EFFIONG
          </div>

          <div className={elementClass(["navbar-socials"], ["navbar-hidden"])}>
            <span>Works</span>

            <span>About Me</span>

            <span>Experiences</span>
          </div>

          <div className="nav-buttons">
            {/* <ThemeButton /> */}
            {/* <button
              className={elementClass(["navbar-btn"], ["navbar-hidden"])}
              onClick={openContactForm}
            >
              Work With Me
            </button> */}
          </div>
        </>
      ) : (
        <>
          <div className={elementClass(["navbar-hidden"], ["contact"])}>
            <div className="contact-cnt">
              <div className="contact-cnt-hdr">
                <div>
                  <CiMail />
                </div>
                <span>Start a Project</span>
              </div>

              <div className="contact-cnt-title">
                Tell me about your next project
              </div>

              <div className="contact-cnt-desc">
                Got an idea, a project, or just a direction you want to explore?
                Whether it’s motion design, video editing, or full visual
                direction—let’s talk about how to bring it to life. Drop a few
                details below, and I’ll get back to you
              </div>
            </div>
            <div className="contact-form">
              <form>
                <input
                  className="contact-form-input"
                  type="text"
                  name="name"
                  value={formData.name}
                  placeholder="Company/Your Name"
                  onChange={handleFormChange}
                />

                <input
                  className="contact-form-input"
                  type="email"
                  name="email"
                  value={formData.email}
                  placeholder="Email"
                  onChange={handleFormChange}
                />

                <input
                  className="contact-form-input"
                  type="text"
                  inputMode="numeric"
                  name="price_range"
                  value={formData.price_range}
                  placeholder="Price Range"
                  onChange={handleFormChange}
                />

                <div className="contact-form-select contact-form-input">
                  <div onClick={toggleDropdown}>
                    <span>{formData.service || "Service"}</span>
                    <span>
                      {dropdownOpen ? <IoCaretUp /> : <IoCaretDown />}
                    </span>
                  </div>

                  {dropdownOpen && (
                    <div className="contact-form-select-options">
                      <div onClick={() => selectClick(0)}>Motion Design</div>
                      <div onClick={() => selectClick(1)}>Video Edit</div>
                      <div onClick={() => selectClick(2)}>Visual Direction</div>
                    </div>
                  )}
                </div>

                <textarea
                  className="contact-form-textarea contact-form-input"
                  placeholder="Message"
                  value={formData.message}
                  name="message"
                  onChange={handleFormChange}
                ></textarea>

                <button>
                  <span>
                    <IoIosSend />
                  </span>
                  <span>Submit</span>
                </button>
              </form>
            </div>

            <button className="contact-exit" onClick={closeContactForm}>
              <BsX />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
