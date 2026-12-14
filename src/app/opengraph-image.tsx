import { ImageResponse } from "next/og";

export const alt = "Aleksandar Sadžak, Lead Frontend Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const OpengraphImage = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0d0d0d",
          color: "#ededed",
        }}
      >
        <div style={{ fontSize: 34, color: "#e7b31f", fontWeight: 600 }}>
          Lead Frontend Engineer
        </div>
        <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 1, marginTop: 16 }}>
          Aleksandar Sadžak
        </div>
        <div style={{ fontSize: 34, color: "#bdbdbd", marginTop: 32, maxWidth: 980 }}>
          React and React Native for banks and the Serbian government. Shared
          libraries that cut development time by 40%.
        </div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 28, color: "#e7b31f" }}>
          alex.sadzak.net
        </div>
      </div>
    ),
    size,
  );

export default OpengraphImage;
