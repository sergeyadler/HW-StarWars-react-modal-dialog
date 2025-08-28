import friend1 from '../images/friend1.jpg';
import friend2 from '../images/friend2.jpg';
import friend3 from '../images/friend3.jpg';
import friend4 from '../images/friend4.jpg';
import friend5 from '../images/friend5.jpg';
import friend6 from '../images/friend6.jpg';
import friend7 from '../images/friend7.jpg';
import friend8 from '../images/friend8.jpg';
import friend9 from '../images/friend9.jpg';
import main from '../images/main.jpg';

export const heroes = [
    { name: "r2d2", src: friend1 },
    { name: "c3p0", src: friend2 },
    { name: "bubu", src: friend3 },
    { name: "Chubaka", src: friend4 },
    { name: "Han", src: friend5 },
    { name: "leia", src: friend6 },
    { name: "ship", src: friend7 },
    { name: "obiwan", src: friend8 },
    { name: "yoda", src: friend9 },
    { name: "Luke Skywalker", src: main }];


export const friends = [friend1, friend2, friend3, friend4, friend5, friend6, friend7, friend8, friend9];


export const base_url = 'https://sw-info-api.herokuapp.com';

export const  period = 1000 * 60 * 60 * 24;
export const period_days_24 = 1000 * 60 * 60 * 24 * 24;

export const navItems = [
    {
    title: "Home",
    route :"home"
    },

    {
    title: "About Me",
    route :"aboutMe"
    },
    {
    title: "Star Wars",
    route :"starWars"
    },
    {
    title: "Contact",
    route :"contact"
    },
]