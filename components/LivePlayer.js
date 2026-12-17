"use client";
import { useEffect, useRef, useState } from "react";
import { Radio, VideoOff, Maximize2 } from "lucide-react";
import { streamKind, youtubeId } from "@/lib/streams";
import { dict } from "@/lib/i18n";

function Hls({ url, t }) {
  const ref = useRef(null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let hls;
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = url;
    } else {
      import("hls.js").then(({ default: Hls }) => {
        if (!Hls.isSupported()) return setErr(true);
        hls = new Hls({ liveSyncDurationCount: 3 });
        hls.loadSource(url);
        hls.attachMedia(video);
        hls.on(Hls.Events.ERROR, (_e, d) => d.fatal && setErr(true));
      });
    }
    return () => hls?.destroy();
  }, [url]);
  if (err) return <Offline text={t.error} />;
  return <video ref={ref} muted autoPlay playsInline controls />;
}

function Offline({ text }) {
  return (
    <div className="live-off">
      <VideoOff size={30} />
      <span>{text}</span>
    </div>
  );
}

export default function LivePlayer({ s, lang = "tr" }) {
  const t = dict(lang).live;
  const ad = t.table(s.masa <= 4 ? "ucbant" : "amerikan", s.masa);
  const kind = streamKind(s);
  const boxRef = useRef(null);
  const full = () => boxRef.current?.requestFullscreen?.();

  return (
    <article className="live-card">
      <div className="live-screen" ref={boxRef}>
        {kind === "none" && <Offline text={t.soon} />}
        {kind === "youtube" && (
          <iframe src={`https://www.youtube-nocookie.com/embed/${youtubeId(s.url)}?autoplay=1&mute=1&rel=0`} title={ad} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        )}
        {kind === "hls" && <Hls url={s.url} t={t} />}
        {kind === "mjpeg" && <img src={s.url} alt={`${ad} ${t.view}`} />}
        {kind === "iframe" && <iframe src={s.url} title={ad} allow="autoplay; fullscreen" allowFullScreen />}
        {kind !== "none" && <span className="live-badge"><Radio size={13} /> {t.badge}</span>}
      </div>
      <div className="live-foot">
        <strong>{ad}</strong>
        {kind !== "none" && <button onClick={full} aria-label={t.full}><Maximize2 size={16} /></button>}
      </div>
    </article>
  );
}
