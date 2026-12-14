"use client";

import {
  useEffect,
  useRef,
  useState,
  type FC,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import { onest } from "@/utils/fonts";

/*
 * A working slice of the Sentio Home tablet dashboard, rebuilt for the web from the
 * app's HTML mock: one tile of each kind, with the app's own dark tokens and copy.
 */

// Icon paths taken from the Sentio mock (24px grid, stroked)
const paths = {
  power: <><path d="M12 3v9" /><path d="M6.3 6.3a8 8 0 1 0 11.4 0" /></>,
  bulb: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></>,
  blind: <><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M4 8h16M4 12h16M4 16h16" /></>,
  up: <path d="m6 15 6-6 6 6" />,
  down: <path d="m6 9 6 6 6-6" />,
  stop: <rect x="7" y="7" width="10" height="10" rx="2" />,
  minus: <path d="M5 12h14" />,
  plus: <path d="M12 5v14M5 12h14" />,
  fan: <><circle cx="12" cy="12" r="2" /><path d="M12 10c0-4 1-7 4-7 2 0 3 2 2 4-1 1.6-3 3-6 3zM14 12c4 0 7 1 7 4 0 2-2 3-4 2-1.6-1-3-3-3-6zM12 14c0 4-1 7-4 7-2 0-3-2-2-4 1-1.6 3-3 6-3zM10 12c-4 0-7-1-7-4 0-2 2-3 4-2 1.6 1 3 3 3 6z" /></>,
  vacuum: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /><path d="M12 3v3" /></>,
  thermo: <path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z" />,
  walk: <><circle cx="13" cy="4" r="2" /><path d="m9 21 2-6 3 2v5M6 12l3-4h5l2 4 3 1" /></>,
  camera: <><path d="M15 10l5-3v10l-5-3z" /><rect x="3" y="6" width="12" height="12" rx="2" /></>,
  home: <><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  shower: <><path d="M4 20 15 9" /><path d="M13 5a6 6 0 0 1 6 6l-8 2z" /><path d="M8 15v1M6 17v1M10 18v1" /></>,
  plane: <path d="M2 16l20-8-9 13-2-6z" />,
  cloud: <path d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17.5 18z" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  snow: <path d="M12 2v20M4 6l16 12M20 6 4 18M9 3l3 3 3-3M9 21l3-3 3 3" />,
  flame: <path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-6 6-6 9-1-1-1.5-2-1.5-3C4.5 11 5 13 5 15c0 4 3 7 7 7z" />,
  drop: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
  auto: <><path d="M21 12a9 9 0 1 1-3-6.7" /><path d="M21 3v6h-6" /></>,
};
type IconName = keyof typeof paths;

const Icon: FC<{ name: IconName }> = ({ name }) => (
  <svg className="sx-i" viewBox="0 0 24 24" aria-hidden>
    {paths[name]}
  </svg>
);

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/** Percent from a pointer position along an element, for drag sliders. */
const pct = (e: PointerEvent<HTMLElement>, axis: "x" | "y") => {
  const r = e.currentTarget.getBoundingClientRect();
  const v =
    axis === "x"
      ? (e.clientX - r.left) / r.width
      : 1 - (e.clientY - r.top) / r.height;
  return Math.round(clamp(v, 0, 1) * 100);
};

/** Pointer drag + arrow keys for a 0–100 value, as the app's sliders behave. */
const useSlider = (
  set: (v: number) => void,
  axis: "x" | "y",
  value: number,
) => ({
  role: "slider",
  tabIndex: 0,
  "aria-valuemin": 0,
  "aria-valuemax": 100,
  "aria-valuenow": value,
  onPointerDown: (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    set(pct(e, axis));
  },
  onPointerMove: (e: PointerEvent<HTMLElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) set(pct(e, axis));
  },
  onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
    const step = { ArrowUp: 10, ArrowRight: 10, ArrowDown: -10, ArrowLeft: -10 }[
      e.key
    ];
    if (step) {
      e.preventDefault();
      set(clamp(value + step, 0, 100));
    }
  },
});

const Head: FC<{ name: string; state?: ReactNode; right?: ReactNode }> = ({
  name,
  state,
  right,
}) => (
  <div className="sx-top">
    <div>
      <div className="sx-name">{name}</div>
      {state && <div className="sx-state">{state}</div>}
    </div>
    {right}
  </div>
);

const RoundBtn: FC<{
  icon: IconName;
  label: string;
  onClick: () => void;
  tone?: "amber" | "cool" | "heat" | false;
  pressed?: boolean;
  small?: boolean;
  disabled?: boolean;
}> = ({ icon, label, onClick, tone, pressed, small, disabled }) => (
  <button
    type="button"
    className={`sx-btn ${tone ? `sx-btn--${tone}` : ""} ${small ? "sx-btn--sm" : ""}`}
    aria-label={label}
    aria-pressed={pressed}
    disabled={disabled}
    onClick={onClick}
  >
    <Icon name={icon} />
  </button>
);

// ---------- Tiles ----------

// Same model as the app: a PVC roller shutter drops as one piece until its bottom rail
// reaches the sill at `TH` % closed; from there to 100 % the gaps between slats close.
const TH = 80;
const SLAT = 12;
const GAP_MAX = 2.2;

const shadeStyle = (closed: number) => {
  const h = Math.min(closed / TH, 1) * 100;
  const comp = closed <= TH ? 0 : (closed - TH) / (100 - TH);
  const p = SLAT + GAP_MAX * (1 - comp);
  return {
    height: `${h}%`,
    backgroundImage: `linear-gradient(180deg,#f6f5f1 0px,#e9e7e2 4px,#d6d4ce ${SLAT - 3}px,#c9c7c1 ${SLAT - 1}px,rgba(0,0,0,.16) ${SLAT - 1}px,rgba(0,0,0,.16) ${SLAT}px,rgba(70,70,70,.32) ${SLAT}px,rgba(70,70,70,.32) ${p}px)`,
    backgroundSize: `100% ${p}px`,
  };
};

// Sky behind the window follows the time of day, as in the app
const skyFor = (h: number) =>
  h >= 7 && h < 17
    ? "linear-gradient(180deg,#8EC3E6 0%,#CFE6F2 100%)"
    : (h >= 17 && h < 19) || (h >= 6 && h < 7)
      ? "linear-gradient(180deg,#556A9A 0%,#E8A07A 75%,#F4C78E 100%)"
      : "radial-gradient(1.5px 1.5px at 20% 25%,#fff8,transparent),radial-gradient(1px 1px at 70% 15%,#fff7,transparent),radial-gradient(1px 1px at 55% 45%,#fff5,transparent),linear-gradient(180deg,#141B2D,#283553)";

// Label like the app: 100 % = closed
const coverLabel = (closed: number) =>
  closed === 100 ? "Closed" : closed === 0 ? "Open" : `Closed ${closed}%`;

const BlindTile: FC = () => {
  const [closed, setClosed] = useState(35);
  const drag = useRef<{ c0: number; y0: number; h: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [sky, setSky] = useState<string>();
  useEffect(() => setSky(skyFor(new Date().getHours())), []);

  // Relative drag, as in the app: grab anywhere, move by the distance dragged
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    const c0 = clamp((e.clientY - r.top) / r.height, 0, 1) * TH;
    drag.current = { c0, y0: e.clientY, h: r.height };
    setDragging(true);
    setClosed(Math.round(c0));
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    setClosed(Math.round(clamp(d.c0 + ((e.clientY - d.y0) / d.h) * 100, 0, 100)));
  };
  const end = () => {
    drag.current = null;
    setDragging(false);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown") setClosed((c) => Math.min(100, c + 10));
    else if (e.key === "ArrowUp") setClosed((c) => Math.max(0, c - 10));
    else return;
    e.preventDefault();
  };

  return (
    <div className="sx-tile sx-h2">
      <Head name="Living room blind" state={coverLabel(closed)} right={<Icon name="blind" />} />
      <div className="sx-cover">
        <div
          className="sx-window"
          role="slider"
          tabIndex={0}
          aria-label="Living room blind, closed"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={closed}
          aria-valuetext={coverLabel(closed)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={end}
          onPointerCancel={end}
          onKeyDown={onKeyDown}
          style={sky ? { background: sky } : undefined}
        >
          <div className={`sx-shade ${dragging ? "sx-shade--drag" : ""}`} style={shadeStyle(closed)}>
            <div className="sx-shade__bar" />
          </div>
          <span className="sx-pct">{closed}%</span>
        </div>
        <div className="sx-cover__ctrl">
          <RoundBtn icon="up" label="Open blind" onClick={() => setClosed(0)} />
          <RoundBtn icon="stop" label="Stop blind" small onClick={() => {}} />
          <RoundBtn icon="down" label="Close blind" onClick={() => setClosed(100)} />
        </div>
      </div>
    </div>
  );
};

const LightTile: FC<{ name: string; initial: number }> = ({ name, initial }) => {
  const [level, setLevel] = useState(initial);
  const [last, setLast] = useState(initial || 80);
  const on = level > 0;
  const set = (v: number) => {
    setLevel(v);
    if (v > 0) setLast(v);
  };
  const slider = useSlider(set, "x", level);
  return (
    <div className={`sx-tile ${on ? "sx-lit" : ""}`}>
      <div className="sx-glow" aria-hidden />
      <Head
        name={name}
        state={on ? `${level}%` : "Off"}
        right={
          <RoundBtn
            icon="bulb"
            label={`${name}: turn ${on ? "off" : "on"}`}
            pressed={on}
            tone={on && "amber"}
            onClick={() => setLevel(on ? 0 : last)}
          />
        }
      />
      <div className="sx-foot">
        <div className={`sx-bar ${on ? "" : "sx-bar--off"}`} aria-label={`${name} brightness`} {...slider}>
          <div className="sx-bar__fill" style={{ width: `${level}%` }} />
        </div>
      </div>
    </div>
  );
};

// Mirrors the app's ClimateTile: power, mode and target right on the tile.
const MODES = [
  { id: "cool", label: "Cooling", icon: "snow" },
  { id: "heat", label: "Heating", icon: "flame" },
  { id: "dry", label: "Dry", icon: "drop" },
  { id: "fan_only", label: "Fan", icon: "fan" },
  { id: "auto", label: "Auto", icon: "auto" },
] as const;

const ClimateTile: FC = () => {
  const [on, setOn] = useState(true);
  const [mode, setMode] = useState(0);
  const [target, setTarget] = useState(22);
  const m = MODES[mode];
  const accent = on && (m.id === "heat" ? "heat" : "cool");
  const state = `${on ? m.label : "Off"} · Room 26°`;
  return (
    <div className="sx-tile sx-w2">
      <Head
        name="Air conditioner"
        state={state}
        right={
          <RoundBtn
            icon="power"
            label={`Air conditioner: turn ${on ? "off" : "on"}`}
            pressed={on}
            tone={accent}
            onClick={() => setOn(!on)}
          />
        }
      />
      <div className="sx-foot sx-climate">
        <RoundBtn
          icon={m.icon}
          label={`Mode: ${m.label}. Change mode`}
          tone={accent}
          onClick={() => {
            // Choosing a mode also turns the AC on, as in the app
            setMode(on ? (mode + 1) % MODES.length : mode);
            setOn(true);
          }}
        />
        <div className="sx-stepper">
          <RoundBtn
            icon="minus"
            label="Cooler"
            small
            disabled={target <= 16}
            onClick={() => setTarget((t) => t - 1)}
          />
          <span className={`sx-target ${on ? "" : "sx-muted"}`} aria-live="polite">
            {target}°
          </span>
          <RoundBtn
            icon="plus"
            label="Warmer"
            small
            disabled={target >= 30}
            onClick={() => setTarget((t) => t + 1)}
          />
        </div>
      </div>
    </div>
  );
};

const CameraTile: FC = () => (
  <div className="sx-tile sx-w2 sx-h2 sx-cam">
    <svg className="sx-cam__art" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <radialGradient id="sx-vig">
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity=".55" />
        </radialGradient>
      </defs>
      <rect width="400" height="320" fill="#2b3036" />
      <rect y="230" width="400" height="90" fill="#3a3530" />
      <rect x="150" y="60" width="110" height="175" rx="4" fill="#4a4038" />
      <rect x="160" y="70" width="90" height="160" fill="#5b4e43" />
      <circle cx="238" cy="150" r="4" fill="#c9a66b" />
      <rect x="290" y="110" width="50" height="70" fill="#3d444c" />
      <rect x="40" y="100" width="70" height="135" fill="#353b42" />
      <path d="M0 230 L400 230" stroke="#555" strokeWidth="2" />
      <rect width="400" height="320" fill="url(#sx-vig)" />
    </svg>
    <span className="sx-live">
      <i />
      Live
    </span>
    <div className="sx-cam__foot">
      <div>
        <div className="sx-name">Entrance</div>
        <div className="sx-state">Motion 12 min ago</div>
      </div>
      <Icon name="camera" />
    </div>
  </div>
);

const PowerTile: FC<{
  name: string;
  initial: boolean;
  children: (on: boolean) => ReactNode;
  onState?: string;
}> = ({ name, initial, children, onState = "On" }) => {
  const [on, setOn] = useState(initial);
  return (
    <div className="sx-tile">
      <Head
        name={name}
        state={on ? onState : "Off"}
        right={
          <RoundBtn
            icon={name === "Air purifier" ? "fan" : "power"}
            label={`${name}: turn ${on ? "off" : "on"}`}
            pressed={on}
            tone={on && "cool"}
            onClick={() => setOn(!on)}
          />
        }
      />
      <div className="sx-foot">{children(on)}</div>
    </div>
  );
};

const VacuumTile: FC = () => {
  const [cleaning, setCleaning] = useState(false);
  return (
    <div className="sx-tile">
      <Head
        name="Vacuum"
        state={cleaning ? "Cleaning · 96%" : "Docked · 100%"}
        right={<Icon name="vacuum" />}
      />
      <div className="sx-foot">
        <button
          type="button"
          className={`sx-chip ${cleaning ? "sx-chip--on" : ""}`}
          onClick={() => setCleaning(!cleaning)}
        >
          {cleaning ? "Return to dock" : "Clean"}
        </button>
      </div>
    </div>
  );
};

const Reading: FC<{ value: string; label: string }> = ({ value, label }) => (
  <div>
    <b>{value}</b>
    <span>{label}</span>
  </div>
);

const ClimateSensorTile: FC = () => (
  <div className="sx-tile">
    <Head name="Room climate" right={<Icon name="thermo" />} />
    <div className="sx-foot sx-sense">
      <Reading value="21.4°" label="Temperature" />
      <Reading value="44%" label="Humidity" />
    </div>
  </div>
);

// The ESP32-C6 mmWave sensor reports presence on its own
const PresenceTile: FC = () => {
  const [present, setPresent] = useState(false);
  useEffect(() => {
    const id = window.setInterval(() => setPresent((p) => !p), 5000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="sx-tile">
      <Head
        name="Bathroom"
        state={
          <span className={`sx-presence ${present ? "sx-presence--yes" : ""}`}>
            <Icon name="walk" />
            {present ? "Occupied" : "Empty"}
          </span>
        }
      />
      <div className="sx-foot sx-sense">
        <Reading value="23.4°" label="Temperature" />
        <Reading value="58%" label="Humidity" />
      </div>
    </div>
  );
};

// ---------- Dashboard ----------

const scenes: { id: string; label: string; icon: IconName }[] = [
  { id: "home", label: "Coming home", icon: "home" },
  { id: "blinds", label: "Open blinds", icon: "sun" },
  { id: "shower", label: "Shower", icon: "shower" },
  { id: "away", label: "Away", icon: "plane" },
];

const useClock = () => {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
};

export const SentioApp: FC = () => {
  const now = useClock();
  const [running, setRunning] = useState<string | null>(null);
  const timer = useRef<number>(undefined);

  const run = (id: string) => {
    setRunning(id);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setRunning(null), 1600);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const time = now?.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) ?? "19:42";
  const date = now?.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) ?? "";

  return (
    <div className={`sx ${onest.className}`}>
      <div className="sx-head">
        <div className="sx-head__time">
          <Image src="/images/sentio/logo.webp" alt="" width={34} height={40} />
          <div>
            <div className="sx-clock" suppressHydrationWarning>
              {time}
            </div>
            <div className="sx-date" suppressHydrationWarning>
              {date}
            </div>
          </div>
        </div>
        <div className="sx-head__right">
          <div className="sx-weather">
            <Icon name="cloud" />
            <div>
              <b>4°</b>
              <span>Cloudy</span>
            </div>
          </div>
          <span className="sx-avatar" aria-hidden>
            <Icon name="user" />
          </span>
        </div>
      </div>

      <div className="sx-scenes">
        {scenes.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`sx-scene ${running === s.id ? "sx-scene--run" : ""}`}
            onClick={() => run(s.id)}
          >
            <Icon name={s.icon} />
            {s.label}
          </button>
        ))}
      </div>

      <div className="sx-room">
        <h3>Whole home</h3>
      </div>

      <div className="sx-grid">
        <BlindTile />
        <LightTile name="Shelf LED" initial={72} />
        <ClimateTile />
        <LightTile name="Main light" initial={0} />
        <PowerTile name="Air purifier" initial onState="Auto">
          {(on) => (
            <div className={`sx-sense ${on ? "" : "sx-muted"}`}>
              <Reading value={on ? "8" : "–"} label="PM2.5 · Good" />
            </div>
          )}
        </PowerTile>
        <PowerTile name="TV" initial={false}>
          {() => <span className="sx-muted sx-small">LG webOS</span>}
        </PowerTile>
        <CameraTile />
        <VacuumTile />
        <ClimateSensorTile />
        <PresenceTile />
        <PowerTile name="Washing machine" initial>
          {(on) => (
            <div className="sx-watt">
              <b>
                {on ? "412" : "0.0"}
                <small>W</small>
              </b>
              <span>Today 1.18 kWh</span>
            </div>
          )}
        </PowerTile>
      </div>
    </div>
  );
};
