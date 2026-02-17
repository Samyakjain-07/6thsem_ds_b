import React from 'react';
import './home.css';

const Home = () => {
    return (
        <div className="home-container">
            <nav className="navbar">
                <div className="logo"></div>
                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#work">Work</a>
                </div>
            </nav>
            <div className="content">
                <div className="image-container">
                    <img src="/path/to/abes-engineering-college.jpg" alt="ABES Engineering College" className="college-image" />
                </div>
                <div className="text-container">
                    <h1>ABES ENGINEERING COLLEGE</h1>
                </div>
            </div>
        </div>
    );
};

export default Home;