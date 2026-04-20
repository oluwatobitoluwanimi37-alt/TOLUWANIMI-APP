import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <section className="home">
      <div className="home-text">
        <h2>Hello, I'm</h2>
        <h1>TOLU</h1>
        <p>A passionate Frontend Developer building beautiful web experiences.</p>
        <button>View My Work</button>
      </div>

      <div className="home-img">
        <img src="/Screen.png" alt="profile" />
      </div>
    </section>
  );
}
