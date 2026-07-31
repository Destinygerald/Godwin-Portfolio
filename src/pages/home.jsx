import { Navbar } from "../components/general/navbar";
import { About } from "../components/home-page/about";
import { Banner } from "../components/home-page/banner";
import { Experiences } from "../components/home-page/experiences";
import { Works } from "../components/home-page/my-works";
import { Services } from "../components/home-page/services";
import "../styles/home.css";

export default function Page() {
  return (
    <div className="home-page">
      <Navbar />
      <Banner />
      <Services />
      <Works />
      <About />
      <Experiences />
    </div>
  );
}
