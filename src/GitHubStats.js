import React, { useState, useEffect } from 'react';
import './styles.css';

const GitHubStats = () => {
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                setLoading(true);
                const response = await fetch('https://api.github.com/users/JamminPears');
                if (!response.ok) {
                    throw new Error('Failed to fetch user data');
                }
                const data = await response.json();
                setUserData(data);
                setError(null);
            } catch (err) {
                setError(err.message);
                setUserData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, []);

    if (loading) {
        return <div className="github-stats-loading">Loading GitHub stats...</div>;
    }

    if (error || !userData) {
        return null;
    }

    return (
        <div className="github-stats-container">
            <div className="github-header">
                <img 
                    src={userData.avatar_url} 
                    alt={userData.name || userData.login}
                    className="github-avatar"
                />
                <div className="github-user-info">
                    <h3 className="github-name">{userData.name || userData.login}</h3>
                    {userData.bio && <p className="github-bio">{userData.bio}</p>}
                </div>
            </div>

            <div className="github-stats-grid">
                <div className="stat-card">
                    <div className="stat-value">{userData.followers}</div>
                    <div className="stat-label">Followers</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{userData.following}</div>
                    <div className="stat-label">Following</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{userData.public_repos}</div>
                    <div className="stat-label">Repositories</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{userData.public_gists}</div>
                    <div className="stat-label">Gists</div>
                </div>
            </div>

            {userData.location && (
                <div className="github-detail">
                    <span className="detail-icon">📍</span>
                    <span>{userData.location}</span>
                </div>
            )}

            {userData.blog && (
                <div className="github-detail">
                    <span className="detail-icon">🔗</span>
                    <a href={userData.blog} target="_blank" rel="noopener noreferrer">
                        {userData.blog}
                    </a>
                </div>
            )}

            {userData.company && (
                <div className="github-detail">
                    <span className="detail-icon">🏢</span>
                    <span>{userData.company}</span>
                </div>
            )}

            <a 
                href={userData.html_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="view-profile-btn"
            >
                View Full GitHub Profile
            </a>
        </div>
    );
};

export default GitHubStats;
