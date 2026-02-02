import React from 'react';
import '../../styles/layout.css';
import LeftPanel from './LeftPanel';
import RightPanel from './RightPanel';

const PageLayout = ({ leftContent, rightContentProps }) => {
    return (
        <div className="page-layout">
            <LeftPanel>{leftContent}</LeftPanel>
            <RightPanel {...rightContentProps} />
        </div>
    );
};

export default PageLayout;
