import React, { useState } from 'react';
import { translations } from '../lib/i18n';
import { promptSuggestions } from '../lib/promptSuggestions';
import { Tooltip } from './Tooltip';
import { Scenario } from '../views/CharacterGeneratorView';

interface PromptHelperProps {
    t: typeof translations.en;
    onAddSuggestion: (suggestion: string) => void;
    onSetScenario?: (scenarioKey: Exclude<Scenario, 'default'>) => void;
    activeScenario?: Scenario;
    referenceImageCount?: number;
}

export const PromptHelper: React.FC<PromptHelperProps> = ({ t, onAddSuggestion, onSetScenario, activeScenario = 'default', referenceImageCount = 0 }) => {

    type SuggestionCategoryKey = keyof typeof promptSuggestions;
    type CategoryKey = SuggestionCategoryKey | 'scenarios';

    const showScenarios = !!onSetScenario;

    const allCategories: { key: CategoryKey; label: string }[] = [
        ...(showScenarios ? [{ key: 'scenarios' as const, label: t.promptHelperScenarios }] : []),
        { key: 'style', label: t.promptHelperStyle },
        { key: 'lighting', label: t.promptHelperLighting },
        { key: 'composition', label: t.promptHelperComposition },
        { key: 'shotType', label: t.promptHelperShotType },
        { key: 'cameraAngle', label: t.promptHelperCameraAngle },
        { key: 'cameraEffects', label: t.promptHelperCameraEffects },
        { key: 'color', label: t.promptHelperColor },
        { key: 'atmosphere', label: t.promptHelperAtmosphere },
        { key: 'effectsDetails', label: t.promptHelperEffectsDetails },
    ];

    const [activeCategory, setActiveCategory] = useState<CategoryKey>(showScenarios ? 'scenarios' : 'style');

    return (
        <div className="flex flex-col gap-1 mt-6 pt-4 border-t border-cyan-400/20">
            <h3 className="font-mono text-cyan-200 text-base mb-2">{t.promptHelperTitle}</h3>
            
            <div className="bg-black/20 rounded-lg border border-cyan-400/20 p-4">
                {/* Tab buttons */}
                <div className="flex flex-wrap gap-2 border-b border-cyan-400/20 pb-3 mb-3" role="tablist">
                    {allCategories.map(({ key, label }) => (
                        <button
                            key={key}
                            onClick={() => setActiveCategory(key)}
                            role="tab"
                            aria-selected={activeCategory === key}
                            className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-full transition-all duration-300 y2k-interactive-scan ${
                                activeCategory === key
                                    ? 'bg-pink-500 text-white shadow-md shadow-pink-500/30'
                                    : 'bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* Tab content */}
                <div className="flex flex-wrap gap-2 animate-fade-in min-h-[120px]" role="tabpanel">
                    {activeCategory === 'scenarios' && showScenarios && onSetScenario ? (
                        <>
                            <Tooltip text={t.promptHelperMultiAngleSeparateTooltip}>
                                 <button
                                    onClick={() => onSetScenario('multi_angle_separate')}
                                    className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-full transition-all duration-300 y2k-interactive-scan ${
                                        activeScenario === 'multi_angle_separate'
                                            ? 'bg-pink-500 text-white shadow-md shadow-pink-500/30'
                                            : 'bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40'
                                    }`}
                                >
                                    + {t.promptHelperMultiAngleSeparate}
                                </button>
                            </Tooltip>
                            <Tooltip text={t.promptHelperMultiAngleCompositeTooltip}>
                                 <button
                                    onClick={() => onSetScenario('multi_angle_composite')}
                                    className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-full transition-all duration-300 y2k-interactive-scan ${
                                        activeScenario === 'multi_angle_composite'
                                            ? 'bg-pink-500 text-white shadow-md shadow-pink-500/30'
                                            : 'bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40'
                                    }`}
                                >
                                    + {t.promptHelperMultiAngleComposite}
                                </button>
                            </Tooltip>
                            <Tooltip text={referenceImageCount === 0 ? t.promptHelperCharacterSheetFromPhotoTooltip : ''}>
                                 <button
                                    onClick={() => onSetScenario('character_sheet_from_photo')}
                                    disabled={referenceImageCount === 0}
                                    className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-full transition-all duration-300 y2k-interactive-scan disabled:opacity-50 disabled:cursor-not-allowed ${
                                        activeScenario === 'character_sheet_from_photo'
                                            ? 'bg-pink-500 text-white shadow-md shadow-pink-500/30'
                                            : 'bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40'
                                    }`}
                                >
                                    + {t.promptHelperCharacterSheetFromPhoto}
                                </button>
                            </Tooltip>
                        </>
                    ) : (
                        promptSuggestions[activeCategory as SuggestionCategoryKey]?.map((suggestion, index) => (
                            <button
                                key={suggestion}
                                onClick={() => onAddSuggestion(suggestion)}
                                className="px-3 py-1.5 text-xs font-mono font-semibold rounded-full transition-all duration-300 y2k-interactive-scan bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40"
                                style={{ '--animation-order': index } as React.CSSProperties}
                            >
                                + {suggestion}
                            </button>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};