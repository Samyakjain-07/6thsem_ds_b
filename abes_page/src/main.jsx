import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './home';
import Work from './work';

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/work" element={<Work />} />
            </Routes>
        </Router>
    );
};




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
