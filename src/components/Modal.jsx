

import { useEffect } from "react";

const Modal = ({ show, onClose }) => {

    useEffect(() => {
        document.body.classList.add("modal-open");
        return () => document.body.classList.remove("modal-open");
    }, []);
    if (!show) return null;

    return (
        <>
            {/* затемнение */}
            <div className="modal-backdrop fade show"></div>

            {/* модалка */}
            <div
                className="modal fade show"
                tabIndex="-1"
                role="dialog"
                style={{ display: "block" }}
            >
                <div className="modal-dialog">
                    <div className="modal-content">

                        <div className="modal-header">
                            <h5 className="modal-title">Write me!</h5>
                            <button
                                type="button"
                                className="btn-close"
                                onClick={onClose}
                                aria-label="Close"
                            />
                        </div>

                        <div className="modal-body">
                            <p>This website made by Sergey Orlov.</p>
                        </div>

                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>
                                Close
                            </button>
                            <a
                                href="mailto:sergeyadler28@gmail.com"
                                className="btn btn-primary text-white"
                            >
                                Send Email
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default Modal;


//bootstrap veriant
// import React from 'react';
//
// const Modal = ({show,onClose}) => {
//     if (!show) return null;
//     return (
//         <div className="modal" tabIndex="-1"  id="emailModal" aria-hidden="true" >
//             <div className="modal-dialog">
//                 <div className="modal-content">
//                     <div className="modal-header">
//                         <h5 className="modal-title">Write me!</h5>
//                         <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
//                     </div>
//                     <div className="modal-body">
//                          <p>This website made by Sergey Orlov.</p>
//                     </div>
//                     <div className="modal-footer">
//                         <button type="button" className="btn btn-secondary"  onClick={onClose} >Close</button>
//                         <button type="button" className="btn btn-primary">Email</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };
//
// export default Modal;