"use client";

import React, { useRef } from "react";
import Navbar from "@/components/Navbar/Navbar";
import BurstBackdrop from "@/components/BurstBackdrop/BurstBackdrop";
import GraphPath from "@/components/GraphPath/GraphPath";

export default function HomePage() {
  // Refs for nodes (order matters)
  const introRef = useRef<HTMLDivElement | null>(null);
  const featuredRef = useRef<HTMLDivElement | null>(null);
  const p1Ref = useRef<HTMLDivElement | null>(null);
  const p2Ref = useRef<HTMLDivElement | null>(null);
  const p3Ref = useRef<HTMLDivElement | null>(null);

  // Refs for burst holes (same order)
  const introBurstRef = useRef<HTMLDivElement | null>(null);
  const featuredBurstRef = useRef<HTMLDivElement | null>(null);
  const p1BurstRef = useRef<HTMLDivElement | null>(null);
  const p2BurstRef = useRef<HTMLDivElement | null>(null);
  const p3BurstRef = useRef<HTMLDivElement | null>(null);

  return (
    <main className="site-main">
      <Navbar />

      {/* PATH STAGE */}
      <div className="path-stage" style={{ position: "relative" }}>
        {/* Global connecting path (masked under bursts) */}
        <GraphPath
          anchors={[introRef, featuredRef, p1Ref, p2Ref, p3Ref]}
          burstHoles={[introBurstRef, featuredBurstRef, p1BurstRef, p2BurstRef, p3BurstRef]}
          color="#ff003e"
        />

        {/* INTRO (center) */}
        <div ref={introRef} className="anchor center" style={{ left: "50%", top: "12%" }}>
          <div ref={introBurstRef} style={{ position: "relative" }}>
            <BurstBackdrop variant="burst" padding={40} />
            <div className="hero-box" style={{ position: "relative", zIndex: 1 }}>
              <h1 className="hero__title">
                Hi, I&apos;m <span style={{ color: "#ff003e" }}>DIHHDEVIL</span>
              </h1>
              <p className="hero__subtitle">
                I build clean, expressive software — from low-level systems to creative web apps.
              </p>
            </div>
          </div>
        </div>

        {/* FEATURED (center, one big band) */}
        <div ref={featuredRef} className="anchor center" style={{ left: "50%", top: "36%" }}>
          <div ref={featuredBurstRef} style={{ position: "relative" }}>
            <BurstBackdrop variant="band" padding={36} />
            <div className="featured-wrap" style={{ position: "relative", zIndex: 1 }}>
              <h2 className="section-title">Featured Projects</h2>
              <div className="featured-grid">
                {[1, 2, 3].map((i) => (
                  <article key={i} className="card">
                    <div className="card__thumb" />
                    <div className="card__body">
                      <h3 className="card__title">Project {i}</h3>
                      <p className="card__muted">Impactful one-liner about the project.</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* SIDE PROJECTS */}
        {/* P1 LEFT */}
        <div ref={p1Ref} className="anchor left" style={{ left: "22%", top: "56%" }}>
          <div ref={p1BurstRef} style={{ position: "relative" }}>
            <BurstBackdrop variant="burst" padding={36} />
            <article className="node-card" style={{ position: "relative", zIndex: 1 }}>
              <div className="thumb" />
              <div className="body">
                <h3 className="title">Side Project 1</h3>
                <p className="muted">Short note about stack or purpose.</p>
              </div>
            </article>
          </div>
        </div>

        {/* P2 RIGHT */}
        <div ref={p2Ref} className="anchor right" style={{ left: "78%", top: "66%" }}>
          <div ref={p2BurstRef} style={{ position: "relative" }}>
            <BurstBackdrop variant="burst" padding={36} />
            <article className="node-card" style={{ position: "relative", zIndex: 1 }}>
              <div className="thumb" />
              <div className="body">
                <h3 className="title">Side Project 2</h3>
                <p className="muted">Short note about stack or purpose.</p>
              </div>
            </article>
          </div>
        </div>

        {/* P3 LEFT */}
        <div ref={p3Ref} className="anchor left" style={{ left: "22%", top: "79%" }}>
          <div ref={p3BurstRef} style={{ position: "relative" }}>
            <BurstBackdrop variant="burst" padding={36} />
            <article className="node-card" style={{ position: "relative", zIndex: 1 }}>
              <div className="thumb" />
              <div className="body">
                <h3 className="title">Side Project 3</h3>
                <p className="muted">Short note about stack or purpose.</p>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* === everything below lives on the red takeover === */}
      <div className="red-sections">
        <section className="section section--alt">
          <div className="container">
            <h2 className="section-title">Skills</h2>
            <p className="card__muted">Languages, Frameworks, Tools — your stack overview.</p>
          </div>
        </section>

        <section className="section section--dark" style={{ background: "transparent", color: "#0a0a0a" }}>
          <div className="container">
            <h2 className="section-title">About</h2>
            <p className="card__muted" style={{ color: "rgba(0,0,0,.7)" }}>
              A short paragraph about your background, interests, and focus.
            </p>
          </div>
        </section>

        <footer className="section" style={{ textAlign: "center", color: "#0a0a0a" }}>
          © {new Date().getFullYear()} DIHHDEVIL
        </footer>
      </div>
    </main>
  );
}
