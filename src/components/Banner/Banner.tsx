import React from "react";
import styles from "./banner.module.scss";
import videoBg from "../../assets/video/video.mp4";

interface BannerProps {
  title: string;
  description: string;
}

const Banner: React.FC<BannerProps> = ({ title, description }) => {
  return (
    <section className={styles.banner}>
      <div className={styles.videoOverlay}>
        <video src={videoBg} autoPlay loop muted></video>
      </div>
      <div className={styles.bannerOverlay}></div>
      <div className={styles.bannerDecorWrap}>
        <div className={styles.bannerDecorItem1}></div>

        <div className={styles.bannerDecorItem2}>
          <svg
            className={styles.bannerDecorSVG}
            preserveAspectRatio="none"
            data-bbox="0 91 1920 209"
            viewBox="0 91 1920 209"
            height="100%"
            width="100%"
            data-type="shape"
            fill="currentColor"
          >
            <defs>
              <style></style>
            </defs>
            <g>
              <path d="M1920 291C1656.8 169.2 1323.3 91 960 91S262.5 169.2 0 291v9h1920v-9z" />
            </g>
          </svg>
        </div>
      </div>
      <div className="container">
        <div className={styles.bannerTitleWrap}>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
};

export default Banner;
