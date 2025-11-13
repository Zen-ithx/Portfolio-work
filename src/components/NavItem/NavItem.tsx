"use client";
import React from "react";
import styles from "./NavItem.module.scss";

interface NavItemProps {
  label: string;
  href: string;
  icon: string;
  iconActive?: string;
}

const JellyShapes: React.FC = () => (
  <div className={styles.shapeWrapper} aria-hidden="true">
    {/* CYAN blob */}
    <svg
      viewBox="0 0 300 150"
      className={`${styles.shape} ${styles.cyanFill}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <polygon
        points="
          70,18   140,10  230,20  265,42
          285,62  270,102 190,120 120,125
          60,110  20,75   32,42
        "
        fill="#00F7FF"
      />
    </svg>

    {/* RED blob */}
    <svg
      viewBox="0 0 300 150"
      className={`${styles.shape} ${styles.redFill}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <polygon
        points="
          32,28  115,6   168,26  210,38
          298,62 280,112 200,126 120,128
          62,112  6,72   20,40
        "
        fill="#FF003E"
      />
    </svg>
  </div>
);

const NavItem: React.FC<NavItemProps> = ({ label, href, icon, iconActive }) => {
  const activeSrc = iconActive || icon;

  return (
    <a href={href} className={styles.linkWrapper} aria-label={label}>
      {/* Icons (stacked: inactive/active) */}
      <div className={styles.imgWrapper} aria-hidden="true">
        <img src={icon} alt="" className={styles.iconNormal} />
        <img src={activeSrc} alt="" className={styles.iconActive} />
      </div>

      {/* Text (stacked: inactive/active) */}
      <span className={styles.labelStack}>
        <span className={styles.labelNormal}>{label}</span>
        <span className={styles.labelActive}>{label}</span>
      </span>

      {/* Animated shapes */}
      <JellyShapes />
    </a>
  );
};

export default NavItem;
