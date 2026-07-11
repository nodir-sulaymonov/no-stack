import React, { useEffect } from "react";
import Navbar from "./components/navbar";
import Home from "./components/home";
import Stats from "./components/stats";
import Services from "./components/services";
import Portfolio from "./components/portfolio";
import Testimonials from "./components/testimonials";
import Process from "./components/process";
import FAQ from "./components/faq";
import Contact from "./components/contact";
import Footer from "./components/footer";
import ScrollButton from "./components/scroll-button";

import './App.css';

function App() {
    useEffect(() => {
        // Всегда применяем темную тему
        document.documentElement.classList.add('dark');
    }, []);

    return (
        <div className="font-sans tech-grid min-h-screen">
            <Navbar />
            <Home />
            <Stats />
            <Services />
            <Portfolio />
            <Testimonials />
            <Process />
            <FAQ />
            <Contact />
            <Footer />
            <ScrollButton />
        </div>
    );
}

export default App;
