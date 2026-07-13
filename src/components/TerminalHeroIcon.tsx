export default function TerminalHeroIcon() {
    return (
        <div className="flex min-h-[300px] items-center justify-center p-4">
            <svg
                viewBox="0 0 320 320"
                role="img"
                aria-label="Terminal icon"
                className="h-[300px] w-[300px] select-none drop-shadow-[0_15px_35px_rgba(0,0,0,.35)]"
            >
                <defs>
                    <filter id="heroGlow" x="-40%" y="-40%" width="180%" height="180%">
                        <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#10b981" floodOpacity="0.35" />
                    </filter>
                </defs>

                <rect x="10" y="10" width="300" height="300" rx="44" fill="rgba(5,5,5,0.35)" />
                <rect x="10" y="10" width="300" height="300" rx="44" fill="none" stroke="rgba(255,255,255,0.02)" />

                <g filter="url(#heroGlow)" fill="none" stroke="#10b981" strokeLinecap="square" strokeLinejoin="miter">
                    <path d="M 78 112 L 149 142 L 78 171" strokeWidth="10" />
                    <path d="M 145 222 H 218" strokeWidth="8">
                        <animate
                            attributeName="opacity"
                            values="1;0;1"
                            dur="1s"
                            repeatCount="indefinite"
                            keyTimes="0;0.5;1"
                        />
                    </path>
                </g>
            </svg>
        </div>
    );
}