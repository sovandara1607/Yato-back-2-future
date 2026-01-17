
import React, { useState, useEffect, useRef } from 'react';
import { translations } from '../lib/i18n';

export type Tab = 'character' | 'time' | 'poster' | 'film';

interface TabsProps {
    activeTab: Tab;
    setActiveTab: (tab: Tab) => void;
    t: typeof translations.en;
}

export const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab, t }) => {
    const tabs: { id: Tab; label: string }[] = [
        { id: 'character', label: t.tabCharacterGenerator },
        { id: 'time', label: t.tabTimeTravel },
        { id: 'film', label: t.tabFilmsXDream },
        { id: 'poster', label: t.tabPosterDesign },
    ];
    
    const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
    const [gliderStyle, setGliderStyle] = useState<React.CSSProperties>({});

    useEffect(() => {
        const activeTabIndex = tabs.findIndex(tab => tab.id === activeTab);
        const activeTabNode = tabsRef.current[activeTabIndex];
        
        if (activeTabNode) {
            setGliderStyle({
                left: `${activeTabNode.offsetLeft}px`,
                width: `${activeTabNode.offsetWidth}px`,
                height: `${activeTabNode.offsetHeight}px`,
            });
        }
    }, [activeTab, t, tabs]);

    return (
        <div className="w-full max-w-2xl mx-auto px-4">
            <nav 
                className="relative w-full bg-black/40 border border-cyan-500/20 rounded-xl p-1 flex items-center shadow-xl backdrop-blur-xl"
            >
                <div
                    className="absolute rounded-lg bg-gradient-to-r from-pink-600 to-indigo-600 transition-all duration-500 ease-in-out shadow-[0_0_15px_rgba(236,72,153,0.3)] z-0"
                    style={{ ...gliderStyle }}
                />
                {tabs.map((tab, index) => (
                    <button
                        ref={el => { tabsRef.current[index] = el; }}
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative z-10 w-full text-center px-2 py-3 rounded-lg transition-all duration-300 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest ${
                            activeTab === tab.id
                                ? 'text-white'
                                : 'text-cyan-200/50 hover:text-cyan-200'
                        }`}
                        aria-current={activeTab === tab.id ? 'page' : undefined}
                    >
                        {tab.label}
                    </button>
                ))}
            </nav>
        </div>
    );
};
