import React from "react";
import "../stylesheet.css"; // ใช้ชื่อไฟล์ css ที่คุณเซฟไว้
import ProfileCard from "../components/ProfileCard";

export default function AboutMePage() {
  return (
    <div className="aboutme-container">
      {/* include โปรไฟล์การ์ด */}      
      <ProfileCard />

      {/* ส่วน About Me ขวา */}
      <div className="aboutme-content">
        <h1 className="aboutme-title">About <span>Me</span></h1>
        <h2 className="aboutme-highlight">
          I find fulfillment in blending visual design with the power of coding
          to create meaningful experiences.
        </h2>
        <p className="aboutme-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime
          tempora at neque a adipisci nulla voluptatem? Mollitia, officiis,
          architecto earum voluptates obcaecati corrupti voluptatem. Lorem ipsum
          dolor sit amet consectetur adipisicing elit. Iusto maxime tempora at
          neque a adipisci nulla voluptatem? Mollitia, officiis, architecto
          earum voluptates obcaecati corrupti voluptatem.
        </p>
      </div>
            {/* แถบ Nav ด้านขวา */}
      <div className="right-nav">
        <a href="#"><img src="/icons/home.svg" alt="Home" /></a>
        <a href="#"><img src="/icons/user.svg" alt="User" /></a>
        <a href="#"><img src="/icons/message.svg" alt="Message" /></a>
        <a href="#"><img src="/icons/portfolio.svg" alt="Portfolio" /></a>
        <a href="#"><img src="/icons/skills.svg" alt="Skills" /></a>
        <a href="#"><img src="/icons/blog.svg" alt="Blog" /></a>
        <a href="#"><img src="/icons/contact.svg" alt="Contact" /></a>
      </div>
    
    </div>
  );
}
