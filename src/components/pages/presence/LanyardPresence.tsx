import { useEffect, useState } from "react";
import { Music2 } from "lucide-react";

import { Activity, PresenceData } from "../../../types/lanyard";
import ActivityCard from "./ActivityCard";

interface LanyardPresenceProps {
  presence: PresenceData;
}

interface LastFmSnippet {
  name: string;
  artist: string;
  image: string;
  isPlaying: boolean;
  url: string;
}

export default function LanyardPresence({ presence }: LanyardPresenceProps) {
  const { activities, discord_status } = presence;
  const [recentTrack, setRecentTrack] = useState<LastFmSnippet | null>(null);

  useEffect(() => {
    if (activities.length > 0) return;

    let cancelled = false;

    fetch("/api/lastfm?method=user.getrecenttracks&limit=1")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const raw = data?.recenttracks?.track?.[0];
        if (!raw) return;

        const images = Array.isArray(raw.image) ? raw.image : [];
        const img =
          [...images].reverse().find((i: { "#text"?: string }) => i["#text"])?.[
            "#text"
          ] ?? "";

        setRecentTrack({
          name: raw.name,
          artist: raw.artist?.["#text"] ?? "Unknown Artist",
          image: img,
          isPlaying: raw["@attr"]?.nowplaying === "true",
          url: raw.url,
        });
      })
      .catch(() => {
        // Silent fallback if Last.fm proxy isn't reachable
      });

    return () => {
      cancelled = true;
    };
  }, [activities.length]);

  if (activities.length > 0) {
    return (
      <div className="lanyard">
        <div className="lanyard__activities">
          {activities.map((activity: Activity) => (
            <ActivityCard
              key={`${activity.application_id ?? activity.name}-${activity.id}`}
              activity={activity}
            />
          ))}
        </div>
      </div>
    );
  }

  if (recentTrack) {
    return (
      <div className="lanyard">
        <a
          href={recentTrack.url}
          target="_blank"
          rel="noopener noreferrer"
          className="activity-card activity-card--link"
        >
          <div className="activity-card__media">
            {recentTrack.image ? (
              <img src={recentTrack.image} alt="" className="activity-card__image" />
            ) : (
              <div className="activity-card__placeholder">
                <Music2 size={18} aria-hidden="true" />
              </div>
            )}
          </div>

          <div className="activity-card__content">
            <span className="activity-card__label">
              {recentTrack.isPlaying ? "Scrobbling now" : "Last played"}
            </span>
            <h3 className="activity-card__name">{recentTrack.name}</h3>
            <p className="activity-card__details">{recentTrack.artist}</p>
          </div>
        </a>
      </div>
    );
  }

  return (
    <div className="lanyard__empty">
      <span>
        {discord_status === "offline"
          ? "Offline · Away from keyboard."
          : "Online · Nothing currently active."}
      </span>
    </div>
  );
}
