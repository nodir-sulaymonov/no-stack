import React from "react";
import Navbar from "./components/navbar";
import Home from "./components/home";
import TechStack from "./components/techstack";
import Stats from "./components/stats";
import Services from "./components/services";
import Portfolio from "./components/portfolio";
import Process from "./components/process";
import Testimonials from "./components/testimonials";
import Cta from "./components/cta";
import Contact from "./components/contact";
import Footer from "./components/footer";
import ScrollButton from "./components/scroll-button";

import './App.css';

function App() {
    return (
        <div className="font-sans min-h-screen text-body overflow-x-hidden">
            <Navbar />
            <Home />
            <TechStack />
            <Stats />
            <Services />
            <Portfolio />
            <Process />
            <Testimonials />
            <Cta />
            <Contact />
            <Footer />
            <ScrollButton />
        </div>
    );
}

export default App;
