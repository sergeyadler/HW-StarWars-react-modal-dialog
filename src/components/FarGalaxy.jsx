import React, {useEffect, useState} from 'react';
import {base_url, period} from "../utils/constants.jsx";

const FarGalaxy = () => {
    const [text, setText] = useState('Loading...')


    const episode = Math.floor(Math.random() * 6 + 1)
    const storageKey = `crawl-${episode}`;
    useEffect(() => {
        const crawlStorage = JSON.parse(localStorage.getItem(storageKey));
        if (crawlStorage && (Date.now() - crawlStorage.time < period)) {
            setText(crawlStorage.payload)
        } else {
            fetch(`${base_url}/v1/films/${episode}`).then(res => res.json()).then(data => {

                setText(data.opening_crawl);
                const info = {
                    payload: data.opening_crawl,
                    time: Date.now()
                }
                localStorage.setItem(storageKey, JSON.stringify(info));

            })
        }
        return () => {
            console.log('component unmounted');
        }
    }, []);
    return (
        <p className="farGalaxy">
            {text}
        </p>
    );
};

export default FarGalaxy;