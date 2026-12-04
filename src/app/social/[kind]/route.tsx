import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PERSON } from "@/lib/about";
import { getAllPosts, getAllTags } from "@/lib/blogFunctions";
import { SOCIAL_SIZE } from "@/lib/socialImages";

const ink = "#1f1d1c";
const paper = "#f5f5f5";
const orange = "#ff7a1a";
const violet = "#d9baff";
const font = readFileSync(join(process.cwd(), "src/assets/fonts/bricolage-grotesque-800.ttf"));
const wink = "data:image/svg+xml;base64," + readFileSync(join(process.cwd(), "public/brand/guino.svg")).toString("base64");
const project = "data:image/jpeg;base64," + readFileSync(join(process.cwd(), "public/brand/auticuidado-social.jpg")).toString("base64");

const dots = "data:image/svg+xml;base64," + Buffer.from(
  "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1200\" height=\"630\"><defs><pattern id=\"dots\" width=\"18\" height=\"18\" patternUnits=\"userSpaceOnUse\"><circle cx=\"9\" cy=\"9\" r=\"1.15\" fill=\"#8c847a\" fill-opacity=\".30\"/></pattern></defs><rect width=\"1200\" height=\"630\" fill=\"url(#dots)\"/></svg>"
).toString("base64");

const postColors = { cian: "#e4f6fb", violeta: "#f2e7ff", ambar: "#fff4ce", verde: "#eaf5de" };
const tagColors: Record<string, string> = {
  python: violet,
  programación: violet,
  "código": violet,
  básquet: "#ffd23f",
  baloncesto: "#ffd23f",
  nba: "#ffd23f",
  música: "#ff9ab0",
  musica: "#ff9ab0",
};

function Wink({ size }: { size: number }) {
  /* ImageResponse renders embedded image data directly. */
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={wink} alt="" width={size} height={size} />;
}

function Folder({ title, color }: { title: string; color: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
      <div style={{ width: 209, height: 43, background: color, border: `4px solid ${ink}`, borderBottom: "0px", borderRadius: "20px 32px 0 0" }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: color, border: `4px solid ${ink}`, borderRadius: "0 24px 24px 24px", padding: "20px 36px", minHeight: 224, gap: 20 }}>
        <div style={{ fontSize: title.length > 28 ? 58 : 75, letterSpacing: "-0.025em", overflowWrap: "break-word", maxWidth: 745 }}>{title}</div>
        <Wink size={136} />
      </div>
    </div>
  );
}

function Card({ kind, label, color }: { kind: string; label?: string; color?: string }) {
  switch (kind) {
    case "inicio":
      return (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 780 }}>
            <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: "-0.035em" }}>Webs y apps que funcionan, en días</div>
            <div style={{ fontSize: 26, marginTop: 30 }}>Coquimbo, Chile</div>
          </div>
          <Wink size={286} />
        </div>
      );
    case "sobre-mi":
      return (
        <div style={{ display: "flex", alignItems: "center", alignSelf: "center", width: 820, flexDirection: "column", background: "#fff7e6", border: `4px solid ${ink}`, borderRadius: 22, overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: 52, background: orange, borderBottom: `4px solid ${ink}` }}>
            <div style={{ width: 112, height: 15, borderRadius: 12, background: paper, border: `3px solid ${ink}` }} />
          </div>
          <div style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between", padding: "23px 36px 27px" }}>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <div style={{ fontSize: 42 }}>hola, me llamo</div>
              <div style={{ fontSize: 108, letterSpacing: "-0.035em" }}>benja</div>
              <div style={{ fontSize: 31, marginTop: 16 }}>{`${PERSON.name} · Coquimbo, Chile`}</div>
            </div>
            <Wink size={183} />
          </div>
        </div>
      );
    case "proyectos":
      return (
        <div style={{ display: "flex", gap: 42, alignItems: "center", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", flex: "1 1 0" }}>
            <div style={{ fontSize: 67, lineHeight: 1, letterSpacing: "-0.035em" }}>Proyectos</div>
            <div style={{ fontSize: 32, marginTop: 22 }}>Webs y apps en producción</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", border: `4px solid ${ink}`, borderRadius: 18, overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", background: "#b1e2f4", padding: "9px 13px", gap: 7, borderBottom: `4px solid ${ink}` }}>
              {["#e8365d", "#ffd23f", "#6cc24a"].map((dot) => <div key={dot} style={{ width: 13, height: 13, borderRadius: 8, background: dot, border: `1px solid ${ink}` }} />)}
              <div style={{ fontSize: 17, marginLeft: 12 }}>Auticuidado</div>
            </div>
            {/* ImageResponse renders embedded image data directly. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project} alt="" width={608} height={370} />
          </div>
        </div>
      );
    case "blog":
      return <Folder title="blog de benjamonsh" color={orange} />;
    case "etiqueta":
      return <Folder title={label!} color={color!} />;
    default: {
      const title = label!;
      return (
        <div style={{ display: "flex", alignItems: "center", width: "100%", gap: 30 }}>
          <div style={{ display: "flex", flex: "1 1 0", fontSize: title.length > 105 ? 52 : title.length > 64 ? 64 : 76, lineHeight: 1.05, letterSpacing: "-0.025em", overflowWrap: "break-word" }}>{title}</div>
          <Wink size={160} />
        </div>
      );
    }
  }
}

export async function GET(request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  const key = new URL(request.url).searchParams.get("id");
  let label: string | undefined;
  let color: string | undefined;

  if (kind === "etiqueta") {
    const tag = getAllTags().find((entry) => entry === key);
    if (!tag) return new Response(null, { status: 404 });
    label = tag === "python" ? "Python" : tag;
    color = Object.hasOwn(tagColors, tag) ? tagColors[tag] : "#b1e2f4";
  } else if (kind === "articulo") {
    const post = getAllPosts().find((entry) => entry.slug === key);
    if (!post) return new Response(null, { status: 404 });
    label = post.title.length > 170 ? post.title.slice(0, 167).trimEnd() + "…" : post.title;
    color = postColors[post.color];
  } else if (!["inicio", "sobre-mi", "proyectos", "blog"].includes(kind)) {
    return new Response(null, { status: 404 });
  }

  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      padding: "39px 56px 45px", fontFamily: "Bricolage", fontWeight: 800, color: ink,
      backgroundColor: kind === "articulo" ? color : paper,
    }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dots} alt="" {...SOCIAL_SIZE} style={{ position: "absolute", top: 0, left: 0 }} />
      <div style={{ display: "flex", alignSelf: "flex-start", background: "white", border: `2px solid ${ink}`, borderRadius: 32, padding: "7px 21px 9px", fontSize: 31, letterSpacing: "-0.025em" }}>benjamonsh ;)</div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1 }}>
        <Card kind={kind} label={label} color={color} />
      </div>
      <div style={{ display: "flex", alignSelf: "flex-end", background: "white", borderRadius: 15, fontSize: 20, padding: "3px 10px" }}>benjamonsh.cl</div>
    </div>,
    {
      ...SOCIAL_SIZE,
      fonts: [{ name: "Bricolage", data: font, weight: 800 }],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400" },
    },
  );
}
