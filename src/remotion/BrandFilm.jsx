import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
};

function Grid() {
  return (
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(15,23,42,0.075) 1px, transparent 1px), linear-gradient(0deg, rgba(15,23,42,0.055) 1px, transparent 1px)",
        backgroundSize: "128px 128px",
      }}
    />
  );
}

function LogoMark({ frame, fps }) {
  const scale = spring({ frame: frame - 6, fps, config: { damping: 18, stiffness: 130 } });
  const black = interpolate(frame, [8, 34], [0, 1], clamp);
  const blueTop = interpolate(frame, [24, 50], [0, 1], clamp);
  const blueMain = interpolate(frame, [34, 64], [0, 1], clamp);
  const settle = interpolate(frame, [0, 70], [-15, -8], clamp);

  return (
    <svg
      width="390"
      height="390"
      viewBox="0 0 96 96"
      style={{
        overflow: "visible",
        transform: `scale(${0.82 + scale * 0.18}) rotate(${settle}deg)`,
        filter: "drop-shadow(0 26px 52px rgba(54, 144, 255, 0.24))",
      }}
    >
      <defs>
        <linearGradient id="r-black" x1="10" x2="54" y1="18" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B4047" />
          <stop offset="1" stopColor="#05080B" />
        </linearGradient>
        <linearGradient id="r-blue" x1="36" x2="82" y1="30" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#62C9FF" />
          <stop offset="0.48" stopColor="#1685FF" />
          <stop offset="1" stopColor="#004EDB" />
        </linearGradient>
        <linearGradient id="r-blue-soft" x1="24" x2="70" y1="60" y2="86" gradientUnits="userSpaceOnUse">
          <stop stopColor="#91DDFF" />
          <stop offset="1" stopColor="#245BFF" />
        </linearGradient>
      </defs>
      <path
        d="M18 24 42 10l24 14-24 14v38L18 62V24Z"
        fill="url(#r-black)"
        opacity={black}
        style={{ transform: `translateX(${(1 - black) * -18}px)`, transformOrigin: "48px 48px" }}
      />
      <path d="M42 38 66 24v14L42 52V38Z" fill="#fff" opacity={black * 0.12} />
      <path d="M28 54 42 46v30L28 68V54Z" fill="#071317" opacity={black * 0.22} />
      <path
        d="M42 40 66 26l18 10-42 25-18-10 18-11Z"
        fill="#62C9FF"
        opacity={blueTop}
        style={{ transform: `translateX(${(1 - blueTop) * 18}px)`, transformOrigin: "48px 48px" }}
      />
      <path
        d="M24 54 66 30l18 10v18L42 82 24 72V54Z"
        fill="url(#r-blue)"
        opacity={blueMain}
        style={{ transform: `translateX(${(1 - blueMain) * 24}px)`, transformOrigin: "48px 48px" }}
      />
      <path
        d="M42 62 66 48l18 10-24 14-18-10Z"
        fill="url(#r-blue-soft)"
        opacity={blueMain}
        style={{ transform: `translateX(${(1 - blueMain) * 14}px)`, transformOrigin: "48px 48px" }}
      />
    </svg>
  );
}

export function BrandFilm() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = interpolate(frame, [58, 88], [0, 1], clamp);
  const titleY = interpolate(frame, [58, 88], [26, 0], clamp);
  const line = interpolate(frame, [82, 126], [0, 1], clamp);
  const glow = interpolate(frame, [0, 54, 136, 168], [0.28, 0.78, 0.5, 0.22], clamp);

  return (
    <AbsoluteFill
      style={{
        background: "#F8FAFC",
        color: "#07080D",
        fontFamily: "Manrope, Avenir Next, Arial, sans-serif",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <Grid />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 42% 72%, rgba(0,121,255,0.16), transparent 30rem), radial-gradient(ellipse at 62% 70%, rgba(217,70,239,0.13), transparent 32rem)",
          opacity: glow,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 0,
          width: `${line * 100}%`,
          height: 2,
          background: "linear-gradient(90deg, transparent, #245BFF, #D946EF, transparent)",
          boxShadow: "0 0 34px rgba(139, 92, 246, 0.34)",
        }}
      />
      <div style={{ display: "grid", justifyItems: "center", gap: 22, transform: "translateY(-10px)" }}>
        <LogoMark frame={frame} fps={fps} />
        <div
          style={{
            opacity: title,
            transform: `translateY(${titleY}px)`,
            fontSize: 112,
            fontWeight: 900,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          Kubotal
        </div>
        <div
          style={{
            opacity: title,
            width: 520,
            height: 6,
            borderRadius: 999,
            overflow: "hidden",
            background: "rgba(15,23,42,0.08)",
          }}
        >
          <div
            style={{
              width: `${line * 100}%`,
              height: "100%",
              borderRadius: 999,
              background: "linear-gradient(90deg, #245BFF, #8B5CF6, #D946EF)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
}
