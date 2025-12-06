import React from 'react';

const BackgroundWrapper = ({ children }) => {
    return (
        <div className="relative min-h-screen overflow-hidden bg-neutral-50 dark:bg-neutral-950 transition-colors duration-500 selection:bg-teal-200 selection:text-teal-900 dark:selection:bg-teal-900 dark:selection:text-teal-100">
            {/* CSS 3D Animation Background */}
            <div className="scene">
                <div className="cube-container">
                    {/* Generating cubes with pure CSS animation classes from index.css */}
                    <div className="cube bg-gradient-to-br from-teal-200/20 to-violet-200/20 dark:from-teal-900/10 dark:to-violet-900/10 backdrop-blur-sm rounded-xl"></div>
                    <div className="cube bg-gradient-to-br from-teal-200/20 to-violet-200/20 dark:from-teal-900/10 dark:to-violet-900/10 backdrop-blur-sm rounded-xl"></div>
                    <div className="cube bg-gradient-to-br from-teal-200/20 to-violet-200/20 dark:from-teal-900/10 dark:to-violet-900/10 backdrop-blur-sm rounded-xl"></div>
                    <div className="cube bg-gradient-to-br from-teal-200/20 to-violet-200/20 dark:from-teal-900/10 dark:to-violet-900/10 backdrop-blur-sm rounded-xl"></div>
                    <div className="cube bg-gradient-to-br from-teal-200/20 to-violet-200/20 dark:from-teal-900/10 dark:to-violet-900/10 backdrop-blur-sm rounded-xl"></div>
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default BackgroundWrapper;
