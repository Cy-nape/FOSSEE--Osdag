import React, { useState } from 'react';
import '../../styles/forms.css';

// Simple Tabs implementation
const Tabs = ({ tabs }) => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div>
            <div className="tabs-header">
                {tabs.map((tab, index) => (
                    <div
                        key={index}
                        onClick={() => setActiveTab(index)}
                        className={`tab-item ${activeTab === index ? 'active' : ''}`}
                    >
                        {tab.label}
                    </div>
                ))}
            </div>
            <div>
                {tabs[activeTab].content}
            </div>
        </div>
    );
};

export default Tabs;
