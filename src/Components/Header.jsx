import React, { useState } from "react";
import ToggleSearch from './toggleSearch';
import { Link } from 'react-router-dom';
import './Style.css';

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
            <header>
                <Link to="/chapters"><h1> BirdHealth </h1></Link>
                <input
                    type="text"
                    placeholder="Search"
                    onFocus={handleSearchFocus}
                    readOnly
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
