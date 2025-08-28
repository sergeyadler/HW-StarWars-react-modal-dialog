import React from 'react';
import {Link} from "react-router";

const NavItem = ({ item, hero }) => {
     const path = item.route === "/aboutMe"
       ? `/aboutMe/${hero || "luke"}`
         : item.route;
    return (
        <Link to={path}
              className="nav-item btn btn-danger mx-1" >{item.title}</Link>
    );
};

export default NavItem;