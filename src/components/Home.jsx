import React from 'react';
import Hero from "./Hero.jsx";
import Friends from "./Friends.jsx";
import FarGalaxy from "./FarGalaxy.jsx";

const Home = () => {
    return (
        <main className="clearfix">
            <Hero/>
            <Friends/>
            <FarGalaxy/>
        </main>
    );
};

export default Home;