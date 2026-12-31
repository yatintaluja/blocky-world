import React, { useEffect, useRef, useState } from 'react';
import { CloseButton, Closing, CopyButton, FileButton, FileCard, Group, NumberedList } from './host';
import { ThemePick } from './host/theme';
import { startGame, HOTBAR_META, RECIPES, WORLD_TYPES, CHARACTERS, TOOLS, blockName, isOre, type GameHandle, type GameMode, type WorldType, type ToolId, type Tools } from './engine';

export function App() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const gameRef = useRef<GameHandle | null>(null);
    const joyRef = useRef<HTMLDivElement>(null);
    const joyKnob = useRef<HTMLDivElement>(null);
    const joyPointer = useRef<number | null>(null);
    const lookPointer = useRef<number | null>(null);
    const lookLast = useRef<[number, number]>([0, 0]);
    const hintTimer = useRef(0);

    const [inv, setInv] = useState<number[]>(() => new Array(HOTBAR_META.length).fill(0));
    const [sel, setSel] = useState(0);
    const [hearts, setHearts] = useState(5);
    const [hint, setHint] = useState('');
    const [night, setNight] = useState(false);
    const [craftOpen, setCraftOpen] = useState(false);
    const [saveOpen, setSaveOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [bagOpen, setBagOpen] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [sens, setSens] = useState(1);
    const [invertY, setInvertY] = useState(false);
    const [autoJump, setAutoJump] = useState(true);
    const [soundOn, setSoundOn] = useState(true);
    const [quality, setQuality] = useState<'sharp' | 'smooth'>('sharp');
    const [code, setCode] = useState('');
    const [loadText, setLoadText] = useState('');
    const [loadErr, setLoadErr] = useState('');
    const [started, setStarted] = useState(false);
    const [flying, setFlying] = useState(false);
    const [mode, setMode] = useState<GameMode | null>(null);
    const [wtype, setWtype] = useState<WorldType>('meadow');
    const [charId, setCharId] = useState<string>(CHARACTERS[0].id);
    const [tiltOn, setTiltOn] = useState(false);
    const [tools, setTools] = useState<Tools>({ axe: false, pick: false });
    const [bedNear, setBedNear] = useState(false);
    const [tool, setTool] = useState<ToolId>('hand');
    const [isTouch] = useState(() => 'ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0);
    const tiltOnRef = useRef(false);
    const tiltBase = useRef<{ roll: number; pitch: number } | null>(null);
    const tiltSeen = useRef(0);
    const tiltWatch = useRef(0);
    const invertRef = useRef(false);

    useEffect(() => {
        const cv = canvasRef.current;
        if (!cv) return;
        let timer = 0;
        const g = startGame(cv, {
            onInventory: (c, s, t, tl) => { setInv(c); setSel(s); setTools(t); setTool(tl); },
            onHint: (msg) => {
                setHint(msg);
                window.clearTimeout(timer);
                timer = window.setTimeout(() => setHint(''), 3500);
            },
            onHearts: setHearts,
            onMode: (m) => { setMode(m); setFlying(false); },
            onCraftToggle: () => setCraftOpen(o => !o),
            onSaveCode: () => undefined,
            onBedNear: setBedNear,
            onDay: (f) => setNight(prev => {
                const n = f < 0.5;
                return prev === n ? prev : n;
            }),
        });
        gameRef.current = g;
        return () => { g.stop(); window.clearTimeout(timer); };
    }, []);

    const g = () => gameRef.current;
    const toolDef = TOOLS.find(t => t.id === tool) || TOOLS[0];

    // --- touch joystick
    const joyMove = (e: React.PointerEvent) => {
        if (joyPointer.current !== e.pointerId || !joyRef.current) return;
        const r = joyRef.current.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2);
        const l = Math.hypot(dx, dy);
        if (l > 1) { dx /= l; dy /= l; }
        g()?.setMove(dx, -dy);
        if (joyKnob.current) joyKnob.current.style.transform = `translate(${dx * 34}px, ${dy * 34}px)`;
    };
    const joyStart = (e: React.PointerEvent) => {
        joyPointer.current = e.pointerId;
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        g()?.unlockAudio();
        joyMove(e);
    };
    const joyEnd = (e: React.PointerEvent) => {
        if (joyPointer.current !== e.pointerId) return;
        joyPointer.current = null;
        g()?.setMove(0, 0);
        if (joyKnob.current) joyKnob.current.style.transform = 'translate(0,0)';
    };

    // --- touch look (drag on the world)
    const lookStart = (e: React.PointerEvent) => {
        if (e.pointerType !== 'touch') return;
        if (lookPointer.current !== null) return;   // one look thumb only
        e.preventDefault();
        lookPointer.current = e.pointerId;
        lookLast.current = [e.clientX, e.clientY];
        try { (e.target as HTMLElement).setPointerCapture(e.pointerId); } catch { /* ignore */ }
        g()?.unlockAudio();
    };
    const lookMove = (e: React.PointerEvent) => {
        if (lookPointer.current !== e.pointerId) return;
        const [lx, ly] = lookLast.current;
        g()?.look(e.clientX - lx, e.clientY - ly);
        lookLast.current = [e.clientX, e.clientY];
    };
    const lookEnd = (e: React.PointerEvent) => {
        if (lookPointer.current === e.pointerId) lookPointer.current = null;
    };

    const start = (m: GameMode) => {
        g()?.unlockAudio();
        g()?.newWorld(wtype);
        g()?.setMode(m);
        setStarted(true);
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.getElementById('bw-game')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
    };

    const showHint = (msg: string) => {
        setHint(msg);
        window.clearTimeout(hintTimer.current);
        hintTimer.current = window.setTimeout(() => setHint(''), 3500);
    };

    // Tilt holds the view where the phone is tipped to, the way a window looks at a
    // fixed angle: tip right and the view turns right, hold still and it stays put,
    // bring the phone back upright and the view comes back.
    useEffect(() => { invertRef.current = invertY; }, [invertY]);

    const screenAngle = () => {
        const so = window.screen && window.screen.orientation;
        if (so && typeof so.angle === 'number') return so.angle;
        const wo = (window as unknown as { orientation?: number }).orientation;
        return typeof wo === 'number' ? (wo + 360) % 360 : 0;
    };
    // device angles -> screen-space roll (left/right) and pitch (front/back)
    const tiltVector = (beta: number, gamma: number) => {
        const a = screenAngle() * Math.PI / 180;
        return { roll: gamma * Math.cos(a) + beta * Math.sin(a), pitch: beta * Math.cos(a) - gamma * Math.sin(a) };
    };

    const onOrient = (e: DeviceOrientationEvent) => {
        if (!tiltOnRef.current) return;
        if (e.beta === null || e.gamma === null) return;
        tiltSeen.current = performance.now();
        const v = tiltVector(e.beta, e.gamma);
        const base = tiltBase.current;
        if (!base) { tiltBase.current = v; g()?.setTilt(0, 0); return; }
        const dRoll = v.roll - base.roll, dPitch = v.pitch - base.pitch;
        // a jump this big is the phone being turned over, not a tilt: start again from here
        if (Math.abs(dRoll) > 75 || Math.abs(dPitch) > 75) { tiltBase.current = v; g()?.setTilt(0, 0); return; }
        const soft = (n: number) => {
            const m = Math.abs(n) < 2 ? 0 : n - Math.sign(n) * 2;   // ignore a shaky hand
            return Math.max(-60, Math.min(60, m));
        };
        const RAD = Math.PI / 180;
        g()?.setTilt(-soft(dRoll) * RAD, soft(dPitch) * RAD * (invertRef.current ? -1 : 1));
    };

    // The listener stays attached, so switching Tilt on never jumps the view.
    useEffect(() => {
        const handler = (e: DeviceOrientationEvent) => onOrient(e);
        const rebase = () => { tiltBase.current = null; g()?.setTilt(0, 0); };
        window.addEventListener('deviceorientation', handler);
        window.addEventListener('orientationchange', rebase);
        const so = window.screen && window.screen.orientation;
        if (so && so.addEventListener) so.addEventListener('change', rebase);
        return () => {
            window.removeEventListener('deviceorientation', handler);
            window.removeEventListener('orientationchange', rebase);
            if (so && so.removeEventListener) so.removeEventListener('change', rebase);
        };
    }, []);

    const goFullscreen = () => {
        const el = canvasRef.current?.closest('.bw-stage') as HTMLElement | null;
        const req = (el as unknown as { requestFullscreen?: () => Promise<void>; webkitRequestFullscreen?: () => void } | null);
        try {
            if (req?.requestFullscreen) { req.requestFullscreen().then(() => setMenuOpen(false)).catch(() => showHint('Full screen is blocked here. Try the Full page view instead.')); return; }
            if (req?.webkitRequestFullscreen) { req.webkitRequestFullscreen(); setMenuOpen(false); return; }
        } catch { /* fall through */ }
        showHint('Full screen is blocked here. Try the Full page view instead.');
    };

    const toggleTilt = () => {
        if (tiltOn) {
            tiltOnRef.current = false;
            tiltBase.current = null;
            window.clearTimeout(tiltWatch.current);
            g()?.setTiltEnabled(false);
            setTiltOn(false);
            showHint('Tilt off. Drag on the world to look around.');
            return;
        }
        g()?.unlockAudio();
        const DOE = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined;
        if (!DOE) { showHint('Tilt is not available on this device. Drag to look instead.'); return; }
        const attach = () => {
            tiltOnRef.current = true;
            tiltBase.current = null;
            tiltSeen.current = 0;
            g()?.setTiltEnabled(true);
            setTiltOn(true);
            showHint('Tilt on! Tip the phone to look. Tap Tilt again to stop.');
            // some pages never get a tilt signal; say so instead of doing nothing
            window.clearTimeout(tiltWatch.current);
            tiltWatch.current = window.setTimeout(() => {
                if (tiltOnRef.current && tiltSeen.current === 0) {
                    showHint('No tilt signal reaches the game here. Drag on the world to look instead.');
                }
            }, 1600);
        };
        if (typeof DOE.requestPermission === 'function') {
            DOE.requestPermission()
                .then(r => { if (r === 'granted') attach(); else showHint('Tilt was not allowed. Drag to look instead.'); })
                .catch(() => showHint('Tilt is blocked here. Drag to look instead.'));
        } else attach();
    };

    const hold = (down: () => void, up: () => void) => ({
        onPointerDown: (e: React.PointerEvent) => { e.preventDefault(); g()?.unlockAudio(); down(); },
        onPointerUp: up, onPointerLeave: up, onPointerCancel: up,
    });

    const doLoad = () => {
        const t = loadText.trim();
        if (!t) { setLoadErr('Paste a save code first.'); return; }
        const ok = g()?.loadCode(t) || false;
        if (ok) { setLoadErr(''); setLoadText(''); setSaveOpen(false); }
        else setLoadErr('That code does not look right. Check that the whole code was pasted.');
    };

    return <FileCard>
        <ThemePick storageKey="blocky-theme" lightThemeColor="#fdf3d8" />
        <header className="bw-hero">
            <div className="bw-hero-copy">
                <p className="bw-hero-kicker">A gentle building game for kids</p>
                <h1 className="bw-hero-title">Blocky World</h1>
                <p className="bw-hero-line">Tap. Build. Explore.</p>
                <p className="bw-hero-sub">Dig blocks, stack them into anything, craft tools and dig for shiny ores. Watch the sun go down, then sleep in a bed you made.</p>
                <div className="bw-hero-actions">
                    <button type="button" className="bw-play-now" onClick={() => start('creative')}>Play now</button>
                    <span className="bw-hero-note">Starts in Creative. Endless blocks.</span>
                </div>
                <ul className="bw-trust" aria-label="Safe for kids">
                    <li>No ads</li><li>No chat</li><li>No monsters</li><li>Nothing to buy</li>
                </ul>
            </div>
            <div className="bw-hero-art" aria-hidden="true">
                <span className="bw-sun" /><span className="bw-cloud bw-cloud-a" /><span className="bw-cloud bw-cloud-b" />
                <span className="bw-cube bw-c1" /><span className="bw-cube bw-c2" /><span className="bw-cube bw-c3" />
                <span className="bw-cube bw-c4" /><span className="bw-cube bw-c5" /><span className="bw-cube bw-c6" />
                <span className="bw-cube bw-c7" /><span className="bw-cube bw-c8" /><span className="bw-cube bw-c9" />
                <span className="bw-cube bw-c10" /><span className="bw-cube bw-c11" /><span className="bw-cube bw-c12" />
                <span className="bw-flag" /><span className="bw-ground" />
            </div>
        </header>
        <div className="bw-stage" id="bw-game">
            <canvas
                ref={canvasRef}
                className="bw-canvas"
                onPointerDown={lookStart}
                onPointerMove={lookMove}
                onPointerUp={lookEnd}
                onPointerCancel={lookEnd}
            />
            <div className="bw-cross" aria-hidden>+</div>
            {hint ? <div className="bw-hint" role="status">{hint}</div> : null}
            {mode === 'survival' ? <div className="bw-hearts" aria-label={`${hearts} hearts`}>
                {Array.from({ length: 5 }, (_, i) => <span key={i} className={i < hearts ? 'bw-heart' : 'bw-heart bw-heart-off'}>❤️</span>)}
            </div> : null}
            <div className="bw-topright">
                <button type="button" className="bw-mini" onClick={() => { setMenuOpen(o => !o); setSettingsOpen(false); setSaveOpen(false); setCraftOpen(false); setBagOpen(false); }}><span>Menu</span></button>
                <button type="button" className="bw-mini" onClick={() => { setBagOpen(o => !o); setMenuOpen(false); setSettingsOpen(false); setSaveOpen(false); setCraftOpen(false); }}><span>Bag</span></button>
                <span className="bw-sky" aria-label={night ? 'Night' : 'Day'}>{night ? '🌙' : '☀️'}</span>
                <button type="button" className="bw-mini" onClick={() => { setCraftOpen(o => !o); setSaveOpen(false); }}><span>Craft</span></button>
                <button type="button" className="bw-mini" onClick={() => { setCode(g()?.saveCode() || ''); setLoadErr(''); setSaveOpen(o => !o); setCraftOpen(false); }}><span>Save</span></button>
            </div>

            <div className="bw-joy" ref={joyRef} onPointerDown={joyStart} onPointerMove={joyMove} onPointerUp={joyEnd} onPointerCancel={joyEnd} aria-label="Move">
                <div className="bw-joy-knob" ref={joyKnob} />
            </div>

            <div className="bw-actions">
                <button type="button" className="bw-btn bw-btn-mine" {...hold(() => g()?.setMine(true), () => g()?.setMine(false))}><span>Mine</span></button>
                <button type="button" className="bw-btn bw-btn-place" onClick={() => { g()?.unlockAudio(); g()?.placeOnce(); }}><span>Place</span></button>
                <button type="button" className="bw-btn bw-btn-jump" {...hold(() => g()?.setJump(true), () => g()?.setJump(false))}><span>Jump</span></button>
                {bedNear ? <button type="button" className="bw-btn bw-btn-sleep" onClick={() => { g()?.unlockAudio(); g()?.sleep(); }}><span>Sleep</span></button> : null}
                {isTouch ? <button type="button" className={`bw-btn${tiltOn ? ' bw-btn-on' : ''}`} onClick={toggleTilt}><span>Tilt</span></button> : null}
                {mode === 'creative' ? <button type="button" className={`bw-btn${flying ? ' bw-btn-on' : ''}`} onClick={() => { g()?.toggleFly(); setFlying(g()?.isFlying() || false); }}><span>Fly</span></button> : null}
                {mode === 'creative' && flying ? <button type="button" className="bw-btn" {...hold(() => g()?.setDown(true), () => g()?.setDown(false))}><span>Down</span></button> : null}
            </div>

            <button
                type="button"
                className={`bw-tool${tool !== 'hand' ? ' bw-tool-on' : ''}`}
                onClick={() => { g()?.unlockAudio(); g()?.cycleTool(); }}
                aria-label={`Tool: ${toolDef.name}. Tap to swap.`}
            >
                <span className="bw-tool-emoji">{toolDef.emoji}</span>
                <span className="bw-tool-name">{toolDef.name}</span>
            </button>

            <div className="bw-hotbar" role="group" aria-label="Blocks">
                {HOTBAR_META.map((m, i) => {
                    // ores only take a slot once you have found one
                    if (isOre(m.id) && mode !== 'creative' && inv[i] <= 0 && sel !== i) return null;
                    return (
                        <button
                            key={m.id}
                            type="button"
                            className={`bw-slot${sel === i ? ' bw-slot-on' : ''}`}
                            onClick={() => g()?.select(i)}
                            aria-label={`${m.name}, ${mode === 'creative' ? 'endless' : inv[i]}`}
                        >
                            <span className="bw-slot-emoji">{m.emoji}</span>
                            <span className="bw-slot-count">{mode === 'creative' ? '∞' : inv[i]}</span>
                        </button>
                    );
                })}
            </div>

            {(menuOpen || settingsOpen || saveOpen || craftOpen || bagOpen) ? <div className="bw-scrim" aria-hidden /> : null}
            {menuOpen ? <div className="bw-panel" role="dialog" aria-label="Menu">
                <CloseButton onClick={() => setMenuOpen(false)} />
                <p className="bw-panel-title">Menu</p>
                <div className="bw-menu-col">
                    <FileButton compact variant="primary" onClick={() => setMenuOpen(false)}>Keep playing</FileButton>
                    <FileButton compact variant="secondary" onClick={goFullscreen}>Full screen</FileButton>
                    <FileButton compact variant="secondary" onClick={() => { g()?.sleep(); setMenuOpen(false); }}>Sleep in bed</FileButton>
                    <FileButton compact variant="secondary" onClick={() => { setSettingsOpen(true); }}>Settings</FileButton>
                    <FileButton compact variant="secondary" onClick={() => { setCode(g()?.saveCode() || ''); setLoadErr(''); setSaveOpen(true); setMenuOpen(false); }}>Save and worlds</FileButton>
                    <FileButton compact variant="secondary" onClick={() => { setStarted(false); setMenuOpen(false); }}>Back to title</FileButton>
                </div>
                <ThemePick storageKey="blocky-theme" lightThemeColor="#fdf3d8" />
            </div> : null}

            {settingsOpen ? <div className="bw-panel" role="dialog" aria-label="Settings">
                <CloseButton onClick={() => setSettingsOpen(false)} />
                <p className="bw-panel-title">Settings</p>
                <p className="bw-panel-text">Look speed</p>
                <div className="bw-worlds">
                    {([['Calm', 0.6], ['Normal', 1], ['Fast', 1.7]] as [string, number][]).map(([label, v]) => (
                        <button key={label} type="button" className={`bw-world-btn${sens === v ? ' bw-world-btn-on' : ''}`}
                            onClick={() => { setSens(v); g()?.setSensitivity(v); }}>
                            <span className="bw-world-name">{label}</span>
                        </button>
                    ))}
                </div>
                <p className="bw-panel-text">Invert look (up and down)</p>
                <div className="bw-worlds">
                    {([['Off', false], ['On', true]] as [string, boolean][]).map(([label, v]) => (
                        <button key={label} type="button" className={`bw-world-btn${invertY === v ? ' bw-world-btn-on' : ''}`}
                            onClick={() => { setInvertY(v); g()?.setInvertY(v); }}>
                            <span className="bw-world-name">{label}</span>
                        </button>
                    ))}
                </div>
                <p className="bw-panel-text">Auto jump (hop up one block)</p>
                <div className="bw-worlds">
                    {([['On', true], ['Off', false]] as [string, boolean][]).map(([label, v]) => (
                        <button key={label} type="button" className={`bw-world-btn${autoJump === v ? ' bw-world-btn-on' : ''}`}
                            onClick={() => { setAutoJump(v); g()?.setAutoJump(v); }}>
                            <span className="bw-world-name">{label}</span>
                        </button>
                    ))}
                </div>
                <p className="bw-panel-text">Sound</p>
                <div className="bw-worlds">
                    {([['On', true], ['Off', false]] as [string, boolean][]).map(([label, v]) => (
                        <button key={label} type="button" className={`bw-world-btn${soundOn === v ? ' bw-world-btn-on' : ''}`}
                            onClick={() => { setSoundOn(v); g()?.setSound(v); }}>
                            <span className="bw-world-name">{label}</span>
                        </button>
                    ))}
                </div>
                <p className="bw-panel-text">Graphics</p>
                <div className="bw-worlds">
                    {([['Sharp', 'sharp'], ['Smooth', 'smooth']] as [string, 'sharp' | 'smooth'][]).map(([label, v]) => (
                        <button key={label} type="button" className={`bw-world-btn${quality === v ? ' bw-world-btn-on' : ''}`}
                            onClick={() => { setQuality(v); g()?.setQuality(v); }}>
                            <span className="bw-world-name">{label}</span>
                        </button>
                    ))}
                </div>
                <p className="bw-panel-text">Character</p>
                <div className="bw-worlds">
                    {CHARACTERS.map(c => (
                        <button key={c.id} type="button" className={`bw-world-btn${charId === c.id ? ' bw-world-btn-on' : ''}`}
                            onClick={() => { setCharId(c.id); g()?.setCharacter(c.id); }}>
                            <span className="bw-world-name">{c.name}</span>
                        </button>
                    ))}
                </div>
                <FileButton compact variant="primary" onClick={() => setSettingsOpen(false)}>Done</FileButton>
            </div> : null}

            {bagOpen ? <div className="bw-panel" role="dialog" aria-label="Bag">
                <CloseButton onClick={() => setBagOpen(false)} />
                <p className="bw-panel-title">Bag</p>
                <p className="bw-panel-text">{mode === 'creative' ? 'Everything is endless in Creative. Tap a block to hold it.' : 'Blocks you have collected. Tap one to hold it.'}</p>
                <p className="bw-panel-title">Tools</p>
                <div className="bw-worlds">
                    {TOOLS.map(t => {
                        const locked = t.id === 'axe' ? !tools.axe : t.id === 'pick' ? !tools.pick : false;
                        return (
                            <button key={t.id} type="button" className={`bw-world-btn${tool === t.id ? ' bw-world-btn-on' : ''}`}
                                onClick={() => g()?.setTool(t.id)}>
                                <span className="bw-world-name">{t.emoji} {t.name}{locked ? ' (craft it)' : ''}</span>
                            </button>
                        );
                    })}
                </div>
                {HOTBAR_META.map((m, i) => (
                    <div className="bw-recipe" key={m.id}>
                        <span>{m.name}</span>
                        <span className="bw-bag-row">
                            <span className="bw-bag-count">{mode === 'creative' ? 'endless' : inv[i]}</span>
                            <FileButton compact variant={sel === i ? 'primary' : 'secondary'} onClick={() => { g()?.select(i); setBagOpen(false); }}>Hold</FileButton>
                        </span>
                    </div>
                ))}
            </div> : null}

            {craftOpen ? <div className="bw-panel" role="dialog" aria-label="Craft">
                <CloseButton onClick={() => setCraftOpen(false)} />
                <p className="bw-panel-title">Crafting</p>
                {RECIPES.map((r, i) => {
                    const haveIt = r.outTool === 'axe' ? tools.axe : r.outTool === 'pick' ? tools.pick : false;
                    return (
                        <div className="bw-recipe" key={r.key}>
                            <span>{r.inputs.map(inp => `${inp.n} ${blockName(inp.id)}`).join(' + ')} → {r.outEmoji} {r.outName}</span>
                            {haveIt
                                ? <span className="bw-have">You have it</span>
                                : <FileButton compact variant="secondary" onClick={() => g()?.craft(i)}>Make</FileButton>}
                        </div>
                    );
                })}
            </div> : null}

            {saveOpen ? <div className="bw-panel" role="dialog" aria-label="Save and load">
                <CloseButton onClick={() => setSaveOpen(false)} />
                <p className="bw-panel-title">Save code</p>
                <p className="bw-panel-text">Grown-ups: copy this code and keep it somewhere safe, like a note or a message to yourself. Paste it here later to bring this world back, on any device.</p>
                <div className="bw-code">{code}</div>
                <CopyButton text={code} label="Copy the save code" variant="secondary" compact />
                <p className="bw-panel-title">Load a world</p>
                <textarea
                    className="bw-textarea"
                    value={loadText}
                    onChange={e => setLoadText(e.target.value)}
                    placeholder="Paste a save code here"
                    rows={3}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); doLoad(); } }}
                />
                {loadErr ? <p className="bw-err" role="alert">{loadErr}</p> : null}
                <div className="bw-panel-row">
                    <FileButton compact variant="primary" onClick={doLoad}>Load this world</FileButton>
                </div>
                <p className="bw-panel-title">New world</p>
                <div className="bw-worlds">
                    {WORLD_TYPES.map(t => (
                        <button key={t.id} type="button" className="bw-world-btn" onClick={() => { g()?.newWorld(t.id); setWtype(t.id); setSaveOpen(false); }}>
                            <span className="bw-world-name">{t.name}</span>
                        </button>
                    ))}
                </div>
                <FileButton compact variant="secondary" onClick={() => { const nm = mode === 'creative' ? 'survival' : 'creative'; g()?.setMode(nm); setSaveOpen(false); }}>
                    {mode === 'creative' ? 'Switch to Survival' : 'Switch to Creative'}
                </FileButton>
            </div> : null}

            {!started ? <div className="bw-start">
                <div className="bw-start-card">
                    <p className="bw-start-title">Blocky World</p>
                    <p className="bw-start-sub">Dig, build, craft. The sun moves, so put up lamps before dark!</p>
                    <p className="bw-step-label"><span>1</span> Pick a place</p>
                    <div className="bw-worlds" role="group" aria-label="World">
                        {WORLD_TYPES.map(t => (
                            <button key={t.id} type="button" className={`bw-world-btn${wtype === t.id ? ' bw-world-btn-on' : ''}`} onClick={() => setWtype(t.id)}>
                                <span className="bw-world-name">{t.name}</span>
                            </button>
                        ))}
                    </div>
                    <p className="bw-step-label"><span>2</span> Who are you today?</p>
                    <div className="bw-worlds" role="group" aria-label="Character">
                        {CHARACTERS.map(c => (
                            <button key={c.id} type="button" className={`bw-world-btn${charId === c.id ? ' bw-world-btn-on' : ''}`} onClick={() => { setCharId(c.id); g()?.setCharacter(c.id); }}>
                                <span className="bw-world-name">{c.name}</span>
                            </button>
                        ))}
                    </div>
                    <p className="bw-step-label"><span>3</span> Play</p>
                    <FileButton variant="primary" className="bw-play-creative" onClick={() => start('creative')}>Creative</FileButton>
                    <p className="bw-start-mode">Endless blocks. Fly anywhere. Never get hurt.</p>
                    <FileButton variant="secondary" className="bw-play-survival" onClick={() => start('survival')}>Survival</FileButton>
                    <p className="bw-start-mode">Mine blocks to collect them. Big falls cost hearts.</p>
                    <FileButton variant="secondary" className="bw-start-settings" onClick={() => setSettingsOpen(true)}>Settings</FileButton>
                    <p className="bw-start-safe">No ads. No chat. Nothing to buy.</p>
                </div>
            </div> : null}
        </div>
        <ol className="bw-first-steps" aria-label="First steps">
            <li><strong>Move</strong><span>Use the round pad, or W A S D.</span></li>
            <li><strong>Dig</strong><span>Hold Mine on the block in the middle.</span></li>
            <li><strong>Build</strong><span>Pick a block below, then tap Place.</span></li>
        </ol>
        <Group label="How to play" heading>
            <NumberedList items={[
                'Pick a world first: Meadow, Snow, Desert, Island or a ready-built Town. Then pick who you are: your neighbours in Town wave and say hi. Pick a mode: Creative gives endless blocks and flying. Survival makes you mine blocks before you can place them.',
                'Move with the round pad on the left. Drag on the world to look around. Tap Tilt and tip the phone instead: tip right to look right, and hold still to keep looking that way.',
                'Hold Mine to dig the block in the middle. Tap Place to put down the block you picked.',
                'Trees need the axe and the shiny ores need the pickaxe. The chip above the block bar shows what you are holding; tap it to swap. Dig a tree or an ore and the game swaps for you.',
                'Ores hide in the stone: coal, iron and gold, with diamond deepest down. Dig a tunnel and look for the coloured specks.',
                'Craft 3 wood into a bed and put it down. Stand beside it and a Sleep button appears: sleep and you wake up in the morning with all your hearts. If you ever have a bad fall, you come back at your bed instead of the start.',
                'The Town has a villager who walks the street. Walk up to them and they say hello.',
                'Pick blocks in the bar at the bottom, or tap Bag to see everything you hold and pick from there. A new ore takes its own slot once you find one.',
                'Craft 2 stone into an axe, then 2 wood and 1 stone into the ore pickaxe. It also turns wood into planks, sand into glass, stone into brick, and glass into lamps that glow at night.',
                'Auto jump hops you up single blocks as you walk. Turn it off in Settings. In Creative, Fly lets you float, with Down to come back.',
                'In Survival, big falls cost a heart, but hearts grow back on their own. Nothing here can hurt you.',
            ]} />
        </Group>
        <Group label="On a computer" heading>
            <NumberedList items={[
                'Click the game once to grab the mouse, then move the mouse to look around.',
                'W A S D to walk, Space to jump, left click to mine, right click or E to place, F to fly in Creative, C to craft, number keys to pick a block.',
            ]} />
        </Group>
        <Group label="Keeping your world" heading>
            <NumberedList items={[
                'Tap Save to get a save code. A grown-up can copy it and keep it in a note or message.',
                'Paste the code into Save later to bring the same world back, on this device or another one. The code remembers your mode too.',
                'The Save panel also has a button to switch between Creative and Survival.',
            ]} />
        </Group>
        <Closing>A quiet game with no ads, accounts or chat. Nothing leaves this page except the save code you copy yourself.</Closing>
    </FileCard>;
}
