// import React, { useState } from "react";
// import ToggleSearch from './toggleSearch';
// import { Link } from 'react-router-dom';
// import './Style.css';

// export default function Header() {
//     const [isSearchDialogOpen, setIsSearchDialogOpen] = useState(false);

//     const handleSearchFocus = () => {
//         setIsSearchDialogOpen(true);
//     };

//     const handleCloseSearchDialog = () => {
//         setIsSearchDialogOpen(false);
//     };

//     return (
//         <>
//             <header>
//                 <Link to="/chapters"><h1> BirdHealth </h1></Link>
//                 <input
//                     type="text"
//                     placeholder="Search"
//                     onFocus={handleSearchFocus}
//                     readOnly
//                 />
//             </header>
//             <ToggleSearch 
//                 isOpen={isSearchDialogOpen}
//                 onClose={handleCloseSearchDialog}
//                 chapterId="6893ba2d0f9c1339a62edb56"
//             />
//         </>
//     );
// }
import React, { useState } from "react";
import ToggleSearch from './toggleSearch';
import { Link } from 'react-router-dom';

export default function Header() {
    const [isSearchDialogOpen, setIsSearchDialogOpen] = useState(false);

    const handleSearchFocus = () => {
        setIsSearchDialogOpen(true);
    };

    const handleCloseSearchDialog = () => {
        setIsSearchDialogOpen(false);
    };

    return (
        <>
            <header className="bg-white shadow-sm px-4 py-2 flex justify-around items-center h-[100px]">
                <Link to="/chapters" className="no-underline">
                    <h1 className="text-2xl font-bold text-[#2D6A4F]">BirdHealth</h1>
                </Link>

                <input
                    type="text"
                    placeholder="Search"
                    onFocus={handleSearchFocus}
                    readOnly
                    className="px-2 py-2 border border-[#045b42] rounded-md w-1/5 bg-gray-100 cursor-pointer"
                />
            </header>

            <ToggleSearch 
                isOpen={isSearchDialogOpen}
                onClose={handleCloseSearchDialog}
                chapterId="6893ba2d0f9c1339a62edb56"
            />
        </>
    );
}
