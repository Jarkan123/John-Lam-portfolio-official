import React, { useState, useEffect } from 'react';
import { UI, useLang } from '../i18n';

const Footer: React.FC = () => {
    const [time, setTime] = useState('');
    const { lang, tr } = useLang();

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString(lang === 'vi' ? 'vi-VN' : 'en-US', { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' });
            setTime(timeString);
        };

        updateTime();
        const intervalId = setInterval(updateTime, 1000);

        return () => clearInterval(intervalId);
    }, [lang]);

    return (
        <footer className="bg-white text-black dark:bg-black dark:text-white py-16 px-6 overflow-hidden relative border-t border-black/5 dark:border-white/5">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-12">
                <div className="flex flex-col gap-2">
                    <span className="text-[10px] uppercase tracking-widest opacity-50">John Lam</span>
                    <p className="text-sm max-w-xs opacity-70">
                        {tr(UI.footer.tagline)}
                    </p>
                </div>
                <div className="flex flex-col gap-3 text-right">
                    <span className="text-[10px] uppercase tracking-widest opacity-50">{tr(UI.footer.localTime)}</span>
                    <span id="time-display" className="text-sm font-mono opacity-70">{time}</span>
                </div>
            </div>

            <div className="border-t border-black/10 dark:border-white/10 pt-8 flex justify-between items-center text-[10px] uppercase tracking-widest">
                <span className="opacity-40">© {new Date().getFullYear()} John Lam</span>
                <span className="opacity-40">{tr(UI.footer.rights)}</span>
            </div>

            <div className="mt-12 select-none pointer-events-none">
                 <h1 className="font-display text-[18vw] leading-[0.7] uppercase tracking-tighter text-center opacity-5 dark:opacity-20">John Lam</h1>
            </div>
        </footer>
    );
};

export default Footer;
