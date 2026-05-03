import { Navbar } from "../components/general/navbar";
import { About } from "../components/home-page/about";
import { Banner } from "../components/home-page/banner";
import { Services } from "../components/home-page/services";
import "../styles/home.css";

export default function Page() {
  return (
    <div className="home-page">
      <Navbar />
      <Banner />
      <Services />
      <About />
    </div>
  );
}
