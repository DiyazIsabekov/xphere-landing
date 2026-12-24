"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRightIcon, PlayIcon } from "@phosphor-icons/react/ssr";

const title = "Interactive demos at ATM 2024";
const videoId = "0AyZIUwYWto";
const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

export function WorkVideo() {
  const [showPlayer, setShowPlayer] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (showPlayer) player.current?.focus({ preventScroll: true });
  }, [showPlayer]);

  return (
    <figure className="work-video">
      <div className="work-video-frame">
        {showPlayer ? (
          <iframe
            ref={player}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
            title={`${title} — Xphere Technologies`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="work-video-trigger" aria-label={`Play ${title}`} onClick={() => setShowPlayer(true)}>
            <Image
              src={`https://i.ytimg.com/vi/${videoId}/oar2.jpg`}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 760px) 90vw, 400px"
            />
            <span className="work-video-play" aria-hidden="true"><PlayIcon weight="fill" /></span>
            <span className="work-video-duration" aria-hidden="true">0:45</span>
          </button>
        )}
      </div>
      <figcaption>
        <span>{title}</span>
        <a className="text-link" href={watchUrl} target="_blank" rel="noopener noreferrer">
          Watch on YouTube <ArrowUpRightIcon aria-hidden="true" className="interface-icon" />
        </a>
      </figcaption>
    </figure>
  );
}
