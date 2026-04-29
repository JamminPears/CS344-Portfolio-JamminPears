import React, { createContext, useContext, useState } from 'react';

const SlidingMenuContext = createContext(null);

export function SlidingMenuProvider({ children }) {
    const [open, setOpen] = useState(false);
    const [content, setContent] = useState(null);

    const openMenu = (c) => {
        setContent(c);
        setOpen(true);
    };
    const closeMenu = () => setOpen(false);

    return (
        <SlidingMenuContext.Provider value={{ openMenu, closeMenu }}>
            {children}
            <div className={`sliding-menu ${open ? 'open' : ''}`} role="dialog" aria-hidden={!open}>
                <div className="sliding-menu-inner">
                    <button className="sliding-menu-close" onClick={closeMenu}>×</button>
                    <div className="sliding-menu-content">{content}</div>
                </div>
            </div>
        </SlidingMenuContext.Provider>
    );
}

export function useSlidingMenu() {
    const ctx = useContext(SlidingMenuContext);
    if (!ctx) throw new Error('useSlidingMenu must be used within SlidingMenuProvider');
    return ctx;
}

export default SlidingMenuProvider;
