import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

import { SHARE_SIZE } from "@/lib/seo";

/**
 * The picture WhatsApp, Facebook, X and others show when a link is shared.
 *
 * Drawn at build time from the page's own content, so a new app gets its card
 * without any design work. Two limits of the renderer shape this file: it can't
 * read WebP or CSS variables, so pictures are converted and the accent colour is
 * looked up in globals.css. The result is a JPEG because WhatsApp skips large files.
 */
const publicFile = (src) => join(process.cwd(), "public", src);
const srcFile = (path) => join(process.cwd(), "src", path);

/** Twice the drawn width, so it stays sharp once the renderer scales it down. */
async function picture(src, width, height) {
  const png = await sharp(publicFile(src), { density: 300 })
    .resize(width * 2, height ? height * 2 : undefined, { fit: "cover", position: "top" })
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

/** The dark theme's value, which globals.css lists first. */
async function accentColour(name) {
  const css = await readFile(srcFile("app/globals.css"), "utf8");
  return css.match(new RegExp(`${name}:\\s*(#[0-9a-f]{6})`, "i"))?.[1] ?? "#2fa86a";
}

const PHONE = { width: 250, height: 528 };

/**
 * `icon` and `phones` suit an app, `icons` a list of apps and `photo` a service.
 * All are paths in /public.
 */
export async function shareCard({ title, subtitle, accentVar = "--project-lespa", icon, icons, phones, photo }) {
  const [accent, heading, body, wordmark, iconSrc, iconSrcs, phoneSrcs, photoSrc] = await Promise.all([
    accentColour(accentVar),
    readFile(srcFile("fonts/Saira-600-latin.woff")),
    readFile(srcFile("fonts/IBMPlexSans-400-latin.woff")),
    picture("/global_assets/lespa_wordmark_white.svg", 102),
    icon && picture(icon, 112),
    Promise.all((icons ?? []).map((src) => picture(src, 132))),
    Promise.all((phones ?? []).slice(0, 2).map((src) => picture(src, PHONE.width, PHONE.height))),
    photo && picture(photo, 520, 400),
  ]);

  const card = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: "56px 60px",
          backgroundColor: "#0e1110",
          backgroundImage: `radial-gradient(circle at 85% 45%, ${accent}38 0%, ${accent}00 60%)`,
          fontFamily: "Plex",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 500 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {iconSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={iconSrc} alt="" width={112} height={112} style={{ marginBottom: 28 }} />
            ) : null}
            <div style={{ fontFamily: "Saira", fontSize: title.length > 14 ? 58 : 76, lineHeight: 1.08 }}>{title}</div>
            <div style={{ fontSize: 34, lineHeight: 1.3, marginTop: 18, color: accent }}>{subtitle}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: "#a9b3ae" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={wordmark} alt="" width={102} height={42} style={{ marginRight: 20 }} />
            iamlespa.com
          </div>
        </div>

        {phoneSrcs.length ? (
          <div style={{ display: "flex" }}>
            {phoneSrcs.map((src, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={index}
                src={src}
                alt=""
                {...PHONE}
                style={{
                  marginLeft: index ? 24 : 0,
                  marginTop: index ? 90 : -10,
                  borderRadius: 26,
                  border: "2px solid rgba(255,255,255,0.16)",
                }}
              />
            ))}
          </div>
        ) : null}

        {iconSrcs.length ? (
          <div style={{ display: "flex", flexWrap: "wrap", alignContent: "center", width: 500, justifyContent: "flex-end" }}>
            {iconSrcs.map((src, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={index} src={src} alt="" width={132} height={132} style={{ margin: 14 }} />
            ))}
          </div>
        ) : null}

        {photoSrc ? (
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoSrc} alt="" width={520} height={400} style={{ borderRadius: 24 }} />
          </div>
        ) : null}
      </div>
    ),
    {
      width: SHARE_SIZE.width,
      height: SHARE_SIZE.height,
      fonts: [
        { name: "Saira", data: heading, weight: 600 },
        { name: "Plex", data: body, weight: 400 },
      ],
    },
  );

  const jpeg = await sharp(Buffer.from(await card.arrayBuffer())).jpeg({ quality: 86 }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
}
