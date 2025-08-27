
import EmailMe from "./EmailMe.jsx";
import Modal from "./Modal.jsx";

import { useState } from "react";




const Footer = () => {
    const [show, setShow] = useState(false);

    return (
        <footer className="row align-items-center">
            <EmailMe onClick={() => setShow(true)} />
            <Modal show={show} onClose={() => setShow(false)} />
        </footer>
    );
};

export default Footer;

//bootstrap variant
// const Footer = () => {
//
//     return (
//         <footer className="row align-items-center">
//             <EmailMe />
//             <Modal />
//         </footer>
//
//     );
// };
//
// export default Footer;
