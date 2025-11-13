"use client";
import React from "react";
import styles from "./Navbar.module.scss";
import NavItem from "../NavItem/NavItem";

// Normal icons
import homeIcon from "@/assets/icons/home.svg";
import projectsIcon from "@/assets/icons/projects.svg";
import aboutIcon from "@/assets/icons/about.svg";
import contactIcon from "@/assets/icons/contact.svg";

// Optional active icons (if you have them). If not, it will fall back to the normal icon.
import homeIconActive from "@/assets/icons/home.svg";
import projectsIconActive from "@/assets/icons/projects.svg";
import aboutIconActive from "@/assets/icons/about.svg";
import contactIconActive from "@/assets/icons/contact.svg";

const toSrc = (i: any) => (typeof i === "string" ? i : i?.src ?? "");

const links = [
  {
    label: "Home",
    href: "#home",
    icon: homeIcon,
    iconActive: homeIconActive,
  },
  {
    label: "Projects",
    href: "#projects",
    icon: projectsIcon,
    iconActive: projectsIconActive,
  },
  {
    label: "About",
    href: "#about",
    icon: aboutIcon,
    iconActive: aboutIconActive,
  },
  {
    label: "Contact",
    href: "#contact",
    icon: contactIcon,
    iconActive: contactIconActive,
  },
];

const Navbar: React.FC = () => {
  return (
    <nav className={styles.navbar} aria-label="Primary">
      {links.map((l) => (
        <NavItem
          key={l.label}
          label={l.label}
          href={l.href}
          icon={toSrc(l.icon)}
          iconActive={toSrc(l.iconActive)}
        />
      ))}
    </nav>
  );
};

export default Navbar;
