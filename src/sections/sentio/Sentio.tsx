import type { FC } from "react";
import { sentioStack } from "@/data/profile";
import { SentioApp } from "./SentioApp";

export const Sentio: FC = () => {
  return (
    <section id="sentio" className="section sentio">
      <div className="sentio__copy">
        <h2>Building right now: Sentio Home</h2>
        <p>
          A smart home system I design end to end, used every day in several
          homes by my family and friends.
        </p>
        <p>
          A React Native app with a wall-tablet kiosk mode, climate, vacuum and
          weather control and an automation editor, all talking to Home
          Assistant in real time. Plus my own ESP32 devices: a Zigbee presence
          sensor with mmWave radar and a camera streamer, alongside
          integrations with the devices people already own.
        </p>
        <ul className="chips" aria-label="Sentio Home stack">
          {sentioStack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <figure className="sentio__device">
        <div className="device">
          <SentioApp />
        </div>
        <figcaption>
          A working slice of the Sentio Home tablet dashboard. Try the tiles:
          drag the blind and the light bars, switch the AC mode.
        </figcaption>
      </figure>
    </section>
  );
};
