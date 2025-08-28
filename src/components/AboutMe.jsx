import React, {useEffect, useState} from 'react';
import { period} from "../utils/constants.js";
import {useParams} from "react-router";
import {characters} from "../utils/characters.js";

const AboutMe = () => {
    const {heroId} = useParams();
    const resolvedHeroId = characters[heroId] ? heroId : 'luke';
    const [hero, setHero] = useState({});

    useEffect(() => {
        const storageKey = `about-${resolvedHeroId}`;

        const url = characters[resolvedHeroId].url;
        const heroStorage = JSON.parse(localStorage.getItem(storageKey));



        if(heroStorage && (Date.now() - heroStorage.time <period)){
            setHero(heroStorage.payload)
        }else {
            fetch(url)
                .then(response => response.json())
                .then(data => {
                    setHero(data)
                    const info ={
                        payload: data,
                        time: Date.now()
                    }
                    localStorage.setItem(storageKey, JSON.stringify(info));
                })
        }
    }, [resolvedHeroId])


    return (<div>
        <p>Name: {hero.name}</p>
        <p>Height: {hero.height}</p>
        <p>Weight: {hero.mass}</p>
        <p>Eye color: {hero.eye_color}</p>
        <p>Birth Year: {hero.birth_year}</p>
        <p>Gender: {hero.gender}</p>
        <p>Skin color: {hero.skin_color}</p>

    </div>)
};

export default AboutMe;


















// import React, {useEffect, useState} from 'react';
// import {friends,base_url} from "../utils/constants.js";
// const luke = heroes.find(h => h.name === "Luke Skywalker");
// const DAY = 1000 * 60 * 60 * 24; // 24 hours in milliseconds
// const AboutMe = () => {
//     const [info, setInfo] = useState(() => {
//
//
//         const saved = localStorage.getItem("aboutMe");
//         if (saved) {
//             try {
//             const parsed = JSON.parse(saved);
//             const now = Date.now();
//             if(parsed.expiry && parsed.expiry > now){
//                 return parsed.value;
//             }else {
//                 localStorage.removeItem("aboutMe");
//             }
//         }catch (e){
//                 console.error(e);
//                 localStorage.removeItem("aboutMe");
//             }
//         }
//         return null;
//     });
//     useEffect(() => {
//         if (!info) {
//             fetch(`${base_url}/v1/peoples/1`)
//                 .then(res => res.json())
//                 .then(data => {
//                     setInfo(data);
//                     localStorage.setItem("aboutMe", JSON.stringify({
//                         value: data,
//                         expiry: Date.now() + DAY
//                     }));
//                 }).catch(err => {console.error('Fetch error', err)});
//         }
//         return () => {1
//             console.log("component unmounted");
//         };
//     }, [info]);
//
//     if (!info) return <p>Loading…</p>;
//
//     return (
//         <div>
//
//             <img src={luke.src}></img>
//             <p>Name: {info.name}</p>
//             <p>Height: {info.height} CM</p>
//             <p>Weight: {info.mass} KG</p>
//             <p>Eye color: {info.eye_color} </p>
//             <p>Gender:{info.gender} </p>
//             <p>Birth year:{info.birth_year} </p>
//
//         </div>
//     );
// }
//
//
//
//
//
//
// export default AboutMe;