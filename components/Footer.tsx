import React from 'react';
import { translations } from '../lib/i18n';

interface FooterProps {
    t: typeof translations.en;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
    return (
        <footer className="w-full text-center py-6 px-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
                {t.footerCopyright}
            </p>
        </footer>
    );
};