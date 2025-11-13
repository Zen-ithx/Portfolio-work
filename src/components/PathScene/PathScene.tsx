"use client";
import React from "react";

/**
 * SVG “stage”:
 * - Comic bursts behind: Intro title, Featured band, Side P1/P2/P3
 * - A thick zig-zag ribbon that CONNECTS to those bursts
 * - Mask hides the ribbon under bursts so the path looks embedded
 * - A bottom red takeover that fades in after the last side project
 *
 * ViewBox 1000 x 3000 matches your page height/anchors.
 */
const PathScene: React.FC = () => {
  return (
    <svg className="path-scene" viewBox="0 0 1000 3000" aria-hidden="true" role="img">
      <defs>
        {/* fat drop shadow used almost everywhere */}
        <filter id="ds" x="-40%" y="-40%" width="180%" height="180%">
          <feOffset dx="0" dy="10" />
          <feGaussianBlur stdDeviation="0" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0   0 0 0 .45 0"
          />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* bottom fade to red */}
        <linearGradient id="fadeRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,0,62,0)" />
          <stop offset="35%" stopColor="rgba(255,0,62,.65)" />
          <stop offset="70%" stopColor="rgba(255,0,62,1)" />
          <stop offset="100%" stopColor="rgba(255,0,62,1)" />
        </linearGradient>

        {/* Mask: start white (show ribbon), carve holes where bursts live */}
        <mask id="ribbonMask">
          <rect x="0" y="0" width="1000" height="3000" fill="white" />

          {/* Intro burst hole (bigger + cleaner polygon) */}
          <polygon
            fill="black"
            transform="translate(-250,-40) rotate(-4 500 300) scale(1.75)"
            points="
              170,180  230,140  300,165  355,120  420,165  505,120
              590,165  660,130  720,175  770,155  820,210  805,270
              770,320  720,345  640,365  580,350  520,380  450,360
              390,390  330,360  280,370  240,340  205,290  185,235
            "
          />

          {/* Featured band hole (wider, cleaner angles) */}
          <polygon
            fill="black"
            transform="translate(-340,-1200) scale(1.95, 1.7)"
            points="
              60,1060   940,1060
              980,1100  955,1185  980,1250  940,1300
              60,1300   20,1240   45,1160   20,1100
            "
          />

          {/* Side P1 hole */}
          <polygon
            fill="black"
            transform=""
            points="
              10,1540  120,1502  250,1520  350,1498  450,1538  520,1625
              500,1720  420,1780  320,1815  210,1805  120,1768  50,1685
            "
          />
          {/* Side P2 hole */}
          <polygon
            fill="black"
            points="
              560,1845  660,1810  785,1830  890,1810  975,1845  1000,1940
              980,2030  905,2080  810,2110  700,2095  610,2055  560,1975
            "
          />
          {/* Side P3 hole */}
          <polygon
            fill="black"
            points="
              10,2235  120,2195  245,2212  345,2195  440,2230  515,2320
              495,2420  420,2480  315,2510  205,2495  115,2455  45,2370
            "
          />
        </mask>
      </defs>

      {/* ----------------- bursts (painted below connectors so they sit on top of ribbon) */}
      <g filter="url(#ds)" opacity=".98">
        {/* Intro burst */}
        <polygon
          fill="#ff003e"
          transform="translate(-250,-40) rotate(-4 500 300) scale(1.75)"
          points="
            170,180  230,140  300,165  355,120  420,165  505,120
            590,165  660,130  720,175  770,155  820,210  805,270
            770,320  720,345  640,365  580,350  520,380  450,360
            390,390  330,360  280,370  240,340  205,290  185,235
          "
        />

        {/* Featured burst band */}
        <polygon
          fill="#ff003e"
          transform="translate(-340,-1200) scale(1.95, 1.7)"
          points="
            60,1060   940,1060
            980,1100  955,1185  980,1250  940,1300
            60,1300   20,1240   45,1160   20,1100
          "
        />

        {/* P1 burst */}
        <polygon
          fill="#ff003e"
          points="
            10,1540  120,1502  250,1520  350,1498  450,1538  520,1625
            500,1720  420,1780  320,1815  210,1805  120,1768  50,1685
          "
        />
        {/* P2 burst */}
        <polygon
          fill="#ff003e"
          points="
            560,1845  660,1810  785,1830  890,1810  975,1845  1000,1940
            980,2030  905,2080  810,2110  700,2095  610,2055  560,1975
          "
        />
        {/* P3 burst */}
        <polygon
          fill="#ff003e"
          points="
            10,2235  120,2195  245,2212  345,2195  440,2230  515,2320
            495,2420  420,2480  315,2510  205,2495  115,2455  45,2370
          "
        />
      </g>

      {/* ----------------- main ribbon (hidden wherever bursts sit) */}
      <polyline
        mask="url(#ribbonMask)"
        filter="url(#ds)"
        fill="none"
        stroke="#ff003e"
        strokeWidth="88"
        strokeLinejoin="miter"
        strokeLinecap="butt"
        points="
          520,360
          740,560
          280,760
          740,960
          220,1160
          760,1360
          500,1560
          300,1760
          760,1960
          300,2160
          540,2340
          320,2460
          680,2620
        "
      />

      {/* ----------------- short ‘connectors’ that visibly originate inside each burst */}
      <g filter="url(#ds)" stroke="#ff003e" strokeWidth="88" strokeLinecap="butt" fill="none">
        {/* from Intro burst center down to main ribbon first point */}
        <polyline points="520,360 520,405" />
        {/* From Featured band (middle bottom) to the next segment */}
        <polyline points="740,960 740,1000" />
        {/* From P1 bubble to path */}
        <polyline points="300,1760 300,1798" />
        {/* From P2 bubble to path */}
        <polyline points="760,1960 760,1998" />
        {/* From P3 bubble to path */}
        <polyline points="300,2160 300,2198" />
      </g>

      {/* ----------------- RED TAKEOVER (fades to full red after last elbow) */}
      <g>
        {/* start the fade a bit below P3 elbow */}
        <rect x="0" y="2280" width="1000" height="720" fill="url(#fadeRed)" />
        {/* solid floor so everything below is fully red */}
        <rect x="0" y="3000" width="1000" height="400" fill="#ff003e" />
      </g>
    </svg>
  );
};

export default PathScene;
