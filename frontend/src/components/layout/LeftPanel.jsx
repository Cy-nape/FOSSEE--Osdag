import React from 'react';
import '../../styles/layout.css';

const LeftPanel = ({ children }) => {
    return (
        <div className="left-panel">
            {children}
        </div>
    );
};

export default LeftPanel;
