import React, { useEffect, useRef, useState } from 'react';
import { shuffle, heroPreviewVideos } from '@/lib/galleryMedia';

const FADE_MS = 1000;

const play = (vid) => {
  // The hero must never make sound; React doesn't reliably reflect the muted
  // attribute into the DOM, so set the property directly too.
  vid.muted = true;
  return Promise.resolve(vid.play());
};

// Rotating muted background clips. Two stacked <video> elements take turns: one
// plays while the other holds the next clip, loaded and paused, then fades in on
// top of it. The playing clip stays opaque underneath for the whole fade, so the
// static hero image behind never shows through between clips. That image is the
// fallback whenever nothing can play (low-power mode, data saver, errors).
const HeroVideo = () => {
  // Shuffled once per page load so every visit starts on a different clip.
  const [playlist] = useState(() => shuffle(heroPreviewVideos));
  // clips[i] is the playlist index loaded in <video> i; `active` is the one playing.
  const [{ active, clips }, setDeck] = useState({ active: 0, clips: [0, 1] });
  const [started, setStarted] = useState(false);
  const [fading, setFading] = useState(false);
  const videoRefs = useRef([null, null]);
  const errorCountRef = useRef(0);

  // Play the active clip only while it can be seen. Coming back also re-kicks
  // tabs opened in the background, where Chrome defers the first play().
  useEffect(() => {
    const vid = videoRefs.current[active];
    if (!vid) return undefined;
    let onScreen = true;
    const sync = () => {
      if (!onScreen || document.visibilityState !== 'visible') vid.pause();
      else if (vid.paused && !vid.ended) play(vid).catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    observer.observe(vid);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [active, clips]);

  // Once the fade is over the new clip takes over, and the finished one, now
  // hidden, loads the clip after it.
  useEffect(() => {
    if (!fading) return undefined;
    const timer = setTimeout(() => {
      setFading(false);
      setDeck((deck) => {
        const next = 1 - deck.active;
        const nextClips = [...deck.clips];
        nextClips[deck.active] = (deck.clips[next] + 1) % playlist.length;
        return { active: next, clips: nextClips };
      });
    }, FADE_MS + 100);
    return () => clearTimeout(timer);
  }, [fading, playlist]);

  // If the next clip isn't loaded yet, play() settles later and the current clip
  // simply holds its last frame until then.
  const startFade = () => {
    const next = videoRefs.current[1 - active];
    if (fading || !next || !next.paused) return;
    play(next).then(() => setFading(true)).catch(() => {});
  };

  const skipBrokenClip = (slot) => {
    errorCountRef.current += 1;
    // Every clip failed in a row: stay on the static image, stop looping.
    if (errorCountRef.current >= playlist.length) return;
    setDeck((deck) => {
      const nextClips = [...deck.clips];
      const candidate = (deck.clips[slot] + 1) % playlist.length;
      nextClips[slot] = candidate === deck.clips[1 - slot]
        ? (candidate + 1) % playlist.length
        : candidate;
      return { ...deck, clips: nextClips };
    });
  };

  return (
    <div className="absolute inset-0 isolate" aria-hidden="true">
      {[0, 1].map((slot) => {
        const isActive = slot === active;
        const visible = isActive ? started : fading;
        return (
          <video
            key={slot}
            ref={(el) => { videoRefs.current[slot] = el; }}
            src={playlist[clips[slot]]}
            muted
            playsInline
            preload={isActive || started ? 'auto' : 'none'}
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            onPlaying={() => {
              errorCountRef.current = 0;
              if (isActive) setStarted(true);
            }}
            onTimeUpdate={(e) => {
              const { duration, currentTime } = e.currentTarget;
              if (isActive && (duration - currentTime) * 1000 <= FADE_MS + 250) startFade();
            }}
            onEnded={() => { if (isActive) startFade(); }}
            onError={() => skipBrokenClip(slot)}
            // Only fades IN are animated: a finished clip is hidden instantly,
            // under the clip that just covered it.
            style={{ transition: visible ? `opacity ${FADE_MS}ms ease-in-out` : 'none' }}
            className={`absolute inset-0 w-full h-full object-cover object-center ${
              isActive ? 'z-0' : 'z-[1]'
            } ${visible ? 'opacity-100' : 'opacity-0'}`}
          />
        );
      })}
    </div>
  );
};

export default HeroVideo;
