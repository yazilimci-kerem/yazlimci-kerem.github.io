"use client";

import { useState, useEffect } from "react";

interface Stats {
  repos: number;
  followers: number;
  instagram: string;
  yearStart: number;
}

export default function GitHubStats() {
  const [stats, setStats] = useState<Stats>({ repos: 0, followers: 0, instagram: "5K+", yearStart: 2021 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("https://api.github.com/users/yazilimci-kerem")
      .then((r) => r.json())
      .then((data) => {
        setStats((prev) => ({
          ...prev,
          repos: data.public_repos || 3,
          followers: data.followers || 0,
        }));
        setLoaded(true);
      })
      .catch(() => {
        setStats({ repos: 3, followers: 0, instagram: "5K+", yearStart: 2021 });
        setLoaded(true);
      });
  }, []);

  const experience = new Date().getFullYear() - stats.yearStart;

  const items = [
    { n: loaded ? `${stats.repos}` : "...", l: "GitHub Repo" },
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
