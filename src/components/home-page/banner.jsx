import profile_picture from "/images/profile.jpg";

export function Banner() {
  return (
    <div className="home-page-banner">
      <div className="home-page-banner-img">
        <div className="home-page-banner-img-inner">
          <img src={profile_picture} alt="profile image" />
        </div>
        <div className="home-page-banner-img-label">Let's Connect</div>
      </div>
      <div className="home-page-banner-text">
        “ I don’t just move visuals
        <br /> — I move perspective.
      </div>

      <button>Hire Me ↗</button>
    </div>
  );
}
