import React, { useState } from 'react';
import GoToButton from "./GoToButton";
import { useSearch } from './SearchContext';

const Interests = () => {
    const [interests] = useState([
        { id: 1, name: 'Gaming' },
        { id: 2, name: 'Writing' },
        { id: 3, name: 'History' },
    ]);
    const { searchTerm } = useSearch();

    const highlightText = (text, term) => {
        if (!term) return text;
        const regex = new RegExp(`(${term})`, 'gi');
        const parts = text.split(regex);
        return parts.map((part, index) => 
            regex.test(part) ? 
            <span key={index} className="search-highlight">{part}</span> : 
            part
        );
    };

    const filteredInterests = interests.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`interests ${searchTerm && filteredInterests.length === 0 ? 'hidden-by-search' : ''}`}>
            <h2>Interests</h2>
            {searchTerm && filteredInterests.length === 0 ? (
                <p className="no-results">No interests match "{searchTerm}"</p>
            ) : (
                <ul>
                    {filteredInterests.map(item => (
                        <li key={item.id} className={searchTerm ? 'search-result' : ''}>{highlightText(item.name, searchTerm)}</li>
                    ))}
                </ul>
            )}
            <GoToButton
                to="/ClassesPage.js"
                label="More About My Interests"
                menuContent={<div><h2>Interests</h2><p>Three of my interests are that of Gaming, Writing, and History.
                    I have loved video games since a young age, and they continute to be a major activity of mine.
                    Writing is a more recent interest of mine, while I currently do not write anything major, I still like to creatively express myself through it sometimes.
                    My interest in history has been one I have had for some time now. I think the actions of people and socieites accross time are very fascinating, and it helps me understand the world today.
                    </p></div>}
            />
        </div>
    );
};

export default Interests;