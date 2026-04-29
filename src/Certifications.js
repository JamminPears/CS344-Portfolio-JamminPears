import React, { useState } from 'react';
import GoToButton from "./GoToButton";
import { useSearch } from './SearchContext';

const Certifications = () => {
    const [certifications] = useState([
        { id: 1, name: 'Comptia Security+ V7', date: 'February 2026' },
        { id: 2, name: 'Cisco Certified Network Associate (CCNA)', date: 'Expected July 2026' },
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

    const filteredCertifications = certifications.filter(cert =>
        cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.date.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className={`certifications ${searchTerm && filteredCertifications.length === 0 ? 'hidden-by-search' : ''}`}>
            <h2>Certifications</h2>
            {searchTerm && filteredCertifications.length === 0 ? (
                <p className="no-results">No certifications match "{searchTerm}"</p>
            ) : (
                <ul>
                    {filteredCertifications.map(cert => (
                        <li key={cert.id} className={searchTerm ? 'search-result' : ''}>
                            {highlightText(cert.name, searchTerm)}{cert.date ? ` - ${highlightText(cert.date, searchTerm)}` : ''}
                        </li>
                    ))}
                </ul>
            )}
            <GoToButton
                to="/ClassesPage.js"
                label="About My Certifications"
                menuContent={<div><h2>Certifications</h2><p>Currently, I have the Comptia Security+ Version 7 certification which I earned in February of 2026. It goes over important security concepts and best practices across the world of IT. Alongside that,
                     I am currently studying for the CCNA,
                      this is so I can get a deep look into networking, and develop a thorough understanding of it and how to use Cisco equipment.</p></div>}
            />
        </div>
    );
};

export default Certifications;