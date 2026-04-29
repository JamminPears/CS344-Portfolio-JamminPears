import React, { useState, useEffect } from 'react';
import { useSearch } from './SearchContext';
import './styles.css';

const ProjectCard = ({ project, isFlipped, onFlip, detailsData, loadingDetails, searchTerm }) => {
    const highlightText = (text, term) => {
        if (!term || !text) return text;
        const regex = new RegExp(`(${term})`, 'gi');
        const parts = text.split(regex);
        return parts.map((part, index) => 
            regex.test(part) ? 
            <span key={index} className="search-highlight">{part}</span> : 
            part
        );
    };

    const getLanguageColor = (language) => {
        const colors = {
            'JavaScript': '#f1e05a',
            'Python': '#3572A5',
            'Java': '#b07219',
            'TypeScript': '#3178c6',
            'CSS': '#563d7c',
            'HTML': '#e34c26',
            'React': '#61dafb',
            'Shell': '#89e051',
            'Dockerfile': '#384d54',
            'Markdown': '#083fa1',
            'JSON': '#292929'
        };
        return colors[language] || '#858585';
    };

    return (
        <div 
            className={`flip-card ${isFlipped ? 'flipped' : ''} ${searchTerm ? 'search-result' : ''}`}
            onClick={onFlip}
        >
            <div className="flip-card-inner">
                {/* Front of card */}
                <div className="flip-card-front">
                    <div className="project-header">
                        <h3 className="project-name">
                            {highlightText(project.name, searchTerm)}
                        </h3>
                        <a 
                            href={project.html_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="project-link-btn"
                            title="View on GitHub"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                <polyline points="15 3 21 3 21 9"></polyline>
                                <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                        </a>
                    </div>
                    
                    {project.description && (
                        <p className="project-description">
                            {highlightText(project.description, searchTerm)}
                        </p>
                    )}
                    
                    <div className="project-footer">
                        {project.language && (
                            <div className="project-language">
                                <span 
                                    className="language-dot" 
                                    style={{ backgroundColor: getLanguageColor(project.language) }}
                                ></span>
                                <span className="language-name">
                                    {highlightText(project.language, searchTerm)}
                                </span>
                            </div>
                        )}
                        <div className="project-stats">
                            {project.stargazers_count > 0 && (
                                <span className="stat">⭐ {project.stargazers_count}</span>
                            )}
                            {project.forks_count > 0 && (
                                <span className="stat">🔀 {project.forks_count}</span>
                            )}
                        </div>
                    </div>
                    
                    <div className="flip-hint">Click to see details</div>
                </div>

                {/* Back of card */}
                <div className="flip-card-back">
                    {loadingDetails ? (
                        <div className="details-loading">Loading details...</div>
                    ) : detailsData ? (
                        <div className="project-details">
                            <h4>Project Details</h4>
                            
                            <div className="detail-item">
                                <span className="detail-label">👁️ Watchers:</span>
                                <span className="detail-value">{detailsData.watchers_count || 0}</span>
                            </div>
                            
                            <div className="detail-item">
                                <span className="detail-label">📋 Issues:</span>
                                <span className="detail-value">{detailsData.open_issues_count || 0}</span>
                            </div>
                            
                            <div className="detail-item">
                                <span className="detail-label">🏷️ Releases:</span>
                                <span className="detail-value">{detailsData.releases_count || 0}</span>
                            </div>
                            
                            {detailsData.collaborators_count > 0 && (
                                <div className="detail-item">
                                    <span className="detail-label">👥 Collaborators:</span>
                                    <span className="detail-value">{detailsData.collaborators_count}</span>
                                </div>
                            )}
                            
                            <div className="detail-item">
                                <span className="detail-label">📅 Updated:</span>
                                <span className="detail-value">
                                    {new Date(project.updated_at).toLocaleDateString()}
                                </span>
                            </div>
                            
                            {project.topics && project.topics.length > 0 && (
                                <div className="detail-item full-width">
                                    <span className="detail-label">🏷️ Topics:</span>
                                    <div className="topics-list">
                                        {project.topics.map((topic, idx) => (
                                            <span key={idx} className="topic-badge">{topic}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="details-error">Error loading details</div>
                    )}
                    
                    <div className="flip-hint">Click to go back</div>
                </div>
            </div>
        </div>
    );
};

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [flippedCards, setFlippedCards] = useState({});
    const [detailedInfo, setDetailedInfo] = useState({});
    const [loadingDetails, setLoadingDetails] = useState({});
    const { searchTerm } = useSearch();

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const response = await fetch('https://api.github.com/users/JamminPears/repos?sort=updated&per_page=10');
                if (!response.ok) {
                    throw new Error('Failed to fetch repositories');
                }
                const data = await response.json();
                setProjects(data);
                setError(null);
            } catch (err) {
                setError(err.message);
                setProjects([]);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    const fetchProjectDetails = async (project) => {
        if (detailedInfo[project.id]) {
            return;
        }

        setLoadingDetails(prev => ({ ...prev, [project.id]: true }));
        try {
            const [releasesRes, collaboratorsRes] = await Promise.all([
                fetch(`https://api.github.com/repos/JamminPears/${project.name}/releases`),
                fetch(`https://api.github.com/repos/JamminPears/${project.name}/collaborators`)
            ]);

            const releases = releasesRes.ok ? await releasesRes.json() : [];
            const collaborators = collaboratorsRes.ok ? await collaboratorsRes.json() : [];

            setDetailedInfo(prev => ({
                ...prev,
                [project.id]: {
                    watchers_count: project.watchers_count,
                    open_issues_count: project.open_issues_count,
                    releases_count: releases.length,
                    collaborators_count: collaborators.length - 1 // Exclude owner
                }
            }));
        } catch (err) {
            console.error('Error fetching details:', err);
        } finally {
            setLoadingDetails(prev => ({ ...prev, [project.id]: false }));
        }
    };

    const handleFlip = (project) => {
        if (!flippedCards[project.id]) {
            fetchProjectDetails(project);
        }
        setFlippedCards(prev => ({
            ...prev,
            [project.id]: !prev[project.id]
        }));
    };

    const filteredProjects = projects.filter(project =>
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (project.description && project.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (project.language && project.language.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (loading) {
        return (
            <div className="projects-section">
                <h2>Projects</h2>
                <p className="loading">Loading projects from GitHub...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="projects-section">
                <h2>Projects</h2>
                <p className="error">Error loading projects: {error}</p>
            </div>
        );
    }

    if (!searchTerm && projects.length === 0) {
        return (
            <div className="projects-section">
                <h2>Projects</h2>
                <p className="no-results">No repositories found</p>
            </div>
        );
    }

    return (
        <div id="projects" className={`projects-section ${searchTerm && filteredProjects.length === 0 ? 'hidden-by-search' : ''}`}>
            <h2>Projects</h2>
            {searchTerm && filteredProjects.length === 0 ? (
                <p className="no-results">No projects match "{searchTerm}"</p>
            ) : (
                <>
                    <div className="projects-grid">
                        {filteredProjects.map(project => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                isFlipped={flippedCards[project.id] || false}
                                onFlip={() => handleFlip(project)}
                                detailsData={detailedInfo[project.id]}
                                loadingDetails={loadingDetails[project.id]}
                                searchTerm={searchTerm}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Projects;
