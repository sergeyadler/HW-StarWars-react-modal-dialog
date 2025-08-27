


const EmailMe = ({ onClick }) => {
    return (
        <button
            type="button"
            className="btn btn-danger"
            onClick={onClick}
        >
            Email Me
        </button>
    );
};

export default EmailMe;


//bootstrap veriant

// const EmailMe = () => {
//     return (
//         <div>
//
//         <button type="button"
//                 className="btn btn-danger"
//                 data-bs-toggle="modal"
//                 data-bs-target="#emailModal">
//         Email Me
//     </button>
//         </div>
// )
//     ;
// };
//
// export default EmailMe;
