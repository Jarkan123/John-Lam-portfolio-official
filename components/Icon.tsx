import React, { useEffect } from 'react';

interface IconProps {
    name: string;
    className?: string;
}

// lucide swaps each <i data-lucide> for an <svg> in place. React must never own that node,
// or re-renders (language switch, filters) crash with "removeChild". So the <i> lives inside
// innerHTML of a span React does own, and lucide runs once per frame after icons change.
let pending = false;
const drawIcons = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
        pending = false;
        window.lucide?.createIcons({ attrs: { 'stroke-width': 1.5 } });
    });
};

const escapeAttr = (value: string) => value.replace(/[&"<>]/g, c => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[c] as string));

const Icon: React.FC<IconProps> = ({ name, className = '' }) => {
    useEffect(drawIcons, [name, className]);
    return (
        <span
            aria-hidden="true"
            className="inline-flex flex-shrink-0 items-center justify-center"
            dangerouslySetInnerHTML={{ __html: `<i data-lucide="${escapeAttr(name)}" class="${escapeAttr(className)}"></i>` }}
        />
    );
};

export default Icon;
