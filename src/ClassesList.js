import React, { useState } from 'react';
import GoToButton from './GoToButton';
import { useSearch } from './SearchContext';

const ClassesList = () => {
    const [classes] = useState([
        { id: 1, name: 'Web Computing'},
        { id: 2, name: 'Internet and Distributed Computing'},
        { id: 3, name: 'Computer Security Overview'},
        { id: 4, name: 'Introduction to Aesthetics'}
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

    const filteredClasses = classes.filter(cls =>
        cls.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const isVisible = filteredClasses.length > 0 || !searchTerm;

    return (
        <div id="classes" className={`classes-list ${searchTerm && filteredClasses.length === 0 ? 'hidden-by-search' : ''}`}>
            <h2>Classes Attended</h2>
            {searchTerm && filteredClasses.length === 0 ? (
                <p className="no-results">No classes match "{searchTerm}"</p>
            ) : (
                <ul>
                    {filteredClasses.map(cls => (
                        <li key={cls.id} className={searchTerm ? 'search-result' : ''}>
                            {highlightText(cls.name, searchTerm)}
                        </li>
                    ))}
                </ul>
            )}
            <GoToButton
                to="/ClassesPage.js"
                label="About Classes"
                menuContent={<div><h2>Classes</h2><p>Some of my favorite classes that I attended include Web Computing, Internet and Distributed Computing, Database Management,
                     Computer Security Overview, and Introduction to Aesthetics. Web Computing covered various web technologies including PHP, JavaScript, and Docker.
                     Internet and Distributed Computing offered a look into the concepts and technologies that web services use to communicate.
                     Computer Security Overview went over various aspects of cybersecurity which are important and interesting to me. Finally, Introduction to Aesthetics was a philosphy
                     class that went over art and how we view it in the world. While it is not what I want to make my career about, it is something I find myself passionate about.
                    </p></div>}
            />
        </div>
    );
};

export default ClassesList;