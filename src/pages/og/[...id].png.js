import sharp from "sharp";
import { getPosts, formatDate } from "../../lib/posts.js";
import { postPatternSeed } from "../../lib/post-pattern.js";
import { socialImageSize } from "../../lib/post-social.js";
import { escapeXml } from "../../lib/xml.js";

export async function getStaticPaths() {
  return (await getPosts()).map((post) => ({
    params: { id: post.id },
    props: { post },
  }));
}

export async function GET({ props }) {
  const { post } = props;
  const { width, height } = socialImageSize;
  const { title, date } = post.data;
  const cell = 28 + postPatternSeed(post.id) % 22;
  const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs>
      <pattern id="grid" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse">
        <path d="M${cell} 0H0V${cell}" fill="none" stroke="#ffa8cf" stroke-opacity=".44"/>
        <circle cx="0" cy="0" r="3" fill="#ffa8cf" opacity=".65"/>
      </pattern>
      <linearGradient id="wash" x1="0" x2="1">
        <stop offset=".20" stop-color="#21182a"/>
        <stop offset="1" stop-color="#21182a" stop-opacity=".12"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="#34223e"/>
    <rect width="100%" height="100%" fill="url(#grid)"/>
    <rect width="100%" height="100%" fill="url(#wash)"/>
    <rect width="100%" height="12" fill="#ffa8cf"/>
    <path d="M72 126H1128M72 501H1128" stroke="#ffa8cf" stroke-opacity=".64"/>
    <text x="72" y="92" fill="#ffa8cf" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="35">alice kile</text>
    <text x="72" y="555" fill="#f8eef9" font-family="DejaVu Sans Mono, monospace" font-size="26">${escapeXml(formatDate(date))}</text>
  </svg>`);
  const { data: headline, info } = await sharp({
    text: {
      text: `<span foreground="#f8eef9">${escapeXml(title)}</span>`,
      font: "DejaVu Sans Bold 72",
      width: 1056,
      height: 310,
      wrap: "word-char",
      rgba: true,
    },
  }).png().toBuffer({ resolveWithObject: true });

  const png = await sharp(background)
    .composite([{ input: headline, left: 72, top: Math.round(314 - info.height / 2) }])
    .png()
    .toBuffer();

  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
