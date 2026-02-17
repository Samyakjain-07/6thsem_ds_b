import React from 'react';
import './work.css';

const Work = () => {
    const handleButtonClick = (infoType) => {
        let output;
        switch (infoType) {
            case 'totalMemory':
                output = `Total Memory: ${process.memoryUsage().heapTotal / (1024 * 1024)} MB`;
                break;
            case 'freeMemory':
                output = `Free Memory: ${process.memoryUsage().heapFree / (1024 * 1024)} MB`;
                break;
            case 'userInfo':
                output = `User Info: ${JSON.stringify(require('os').userInfo())}`;
                break;
            case 'cpuArchitecture':
                output = `CPU Architecture: ${require('os').arch()}`;
                break;
            default:
                output = 'Unknown info type';
        }
        document.getElementById('output').innerText = output;
    };

    return (
        <div className="work-container">
            <nav className="navbar">
                <div className="logo"></div>
                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#work">Work</a>
                </div>
            </nav>
            <div className="content">
                <h1>Work with Node.js</h1>
                <div className="button-container">
                    <button onClick={() => handleButtonClick('totalMemory')}>Total Memory</button>
                    <button onClick={() => handleButtonClick('freeMemory')}>Free Memory</button>
                    <button onClick={() => handleButtonClick('userInfo')}>User Info</button>
                    <button onClick={() => handleButtonClick('cpuArchitecture')}>CPU Architecture</button>
                </div>
                <div id="output" className="output"></div>
            </div>
        </div>
    );
};

export default Work;