// app/components/ProfileCard.tsx
"use client"; // เผื่อ component นี้มี interactivity
import React from "react";
import "../stylesheet.css"; // ใช้ css

export default function ProfileCard() {
  return (
    <>
      {/* การ์ดฝั่งซ้าย */}
      <div className="profile-card">
        <h2 className="profile-name">Paphawarin222</h2>
        <img src="/profile.jpg" alt="profile" className="profile-image" />
        <p className="profile-id">STU ID: 6652410003</p>
        <p className="profile-role">Fullstack Web Developer</p>

        {/* social icons */}
        <div className="social-icons">
          <a href="#"><img src="/facebook.svg" alt="facebook" /></a>
          <a href="#"><img src="/x.svg" alt="x" /></a>
          <a href="#"><img src="/instagram.svg" alt="instagram" /></a>
          <a href="#"><img src="/linkedin.svg" alt="linkedin" /></a>
          <a href="#"><img src="/google.svg" alt="google" /></a>
        </div>

        {/* hire me button */}
        <button className="hire-button">HIRE ME!</button>
      </div>
      </>
      );
}