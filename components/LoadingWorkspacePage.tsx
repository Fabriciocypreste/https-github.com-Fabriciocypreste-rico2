import React from 'react';

const LoadingWorkspacePage: React.FC = () => {
    return (
        <div className="bg-[#1a1a1a] text-white w-full h-screen flex flex-col items-center justify-center">
            <div className="text-center">
                <div className="mb-8 p-4 border border-gray-700 rounded-lg inline-block">
                     <div className="flex items-center gap-3">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-400">
                             <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <div>
                            <p className="font-bold text-lg">novopublixy</p>
                            <p className="text-xs text-gray-400">novopublixy-91199685</p>
                        </div>
                    </div>
                </div>
                
                <div className="flex items-center justify-center mb-6">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <h2 className="text-2xl font-semibold">Setting up workspace</h2>
                </div>

                <div className="space-y-2 text-gray-400">
                    <p className="animate-fadeIn" style={{ animationDelay: '0.5s', animationDuration: '1s' }}>Initializing environment</p>
                    <p className="animate-fadeIn" style={{ animationDelay: '1.5s', animationDuration: '1s' }}>Building environment</p>
                    <p className="animate-fadeIn" style={{ animationDelay: '2.5s', animationDuration: '1s' }}>Finalizing</p>
                </div>
            </div>
        </div>
    );
};

export default LoadingWorkspacePage;