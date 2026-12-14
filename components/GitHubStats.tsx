"use client";

import { useState, useEffect } from "react";

interface Stats {
  repos: number | null;
  instagram: string;
  yearStart: number;
}

export default function GitHubStats() {
  const [stats, setStats] = useState<Stats>({ repos: null, instagram: "142", yearStart: 2025 });

  useEffect(() => {
    const ig = localStorage.getItem("kd_instagram_followers") || "142";
    setStats((prev) => ({ ...prev, instagram: ig }));

    fetch("https://api.github.com/users/yazilimci-kerem")
      .then((r) => r.json())
      .then((data) => {
        setStats((prev) => ({ ...prev, repos: data.public_repos ?? 3 }));
      })
      .catch(() => {});
  }, []);

  const experience = new Date().getFullYear() - stats.yearStart;
  const repoDisplay = stats.repos === null ? "..." : `${stats.repos}`;

  const items = [
    { n: repoDisplay, l: "GitHub Repo" },
    { n: `${experience}+`, l: "Yıl Deneyim" },
    { n: stats.instagram, l: "Instagram" },
  ];

  return (
    <div style={{ display: "flex", gap: "2rem", marginTop: "3rem" }}>
      {items.map((s) => (
        <div key={s.l}>
          <div style={{ fontSize: "1.6rem", fontWeight: 300, color: "#6B7F5E" }}>{s.n}</div>
          <div style={{ fontFamily: "sans-serif", fontSize: "0.75rem", color: "#7A7A7A" }}>{s.l}</div>
        </div>
      ))}
    </div>
  );
}
