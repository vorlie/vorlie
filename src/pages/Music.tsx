import { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Disc3,
  Headphones,
  Music2,
  Play,
  Radio,
  RefreshCw,
} from "lucide-react";

import { useLastFm, type LastFmPeriod } from "../hooks/useLastFm";

const periods: Array<{
  value: LastFmPeriod;
  label: string;
}> = [
  { value: "7day", label: "7d" },
  { value: "1month", label: "1m" },
  { value: "3month", label: "3m" },
  { value: "6month", label: "6m" },
  { value: "12month", label: "1y" },
  { value: "overall", label: "All" },
];

const formatNumber = (value: number) => value.toLocaleString();

export default function Music() {
  const [period, setPeriod] = useState<LastFmPeriod>("1month");

  const {
    nowPlaying,
    recentTracks,
    topArtists,
    topTracks,
    topAlbums,
    loading,
    error,
    refresh,
  } = useLastFm(period);

  return (
    <div className="page music-page">
      <header className="page-bar">
        <div className="page-bar__main">
          <span className="page-bar__eyebrow">Last.fm</span>
          <h1 className="page-bar__title">Music</h1>
          <p className="page-bar__description">
            Live scrobbles, recent tracks, and listening history.
          </p>
        </div>

        <div className="page-bar__actions">
          <button
            type="button"
            className="button button--secondary"
            onClick={() => void refresh()}
            disabled={loading}
            aria-label="Refresh Last.fm data"
          >
            <RefreshCw
              size={14}
              className={loading ? "music-refresh__spinning" : ""}
              aria-hidden="true"
            />
            Refresh
          </button>

          <a
            href="https://www.last.fm/user/vorlie"
            target="_blank"
            rel="noopener noreferrer"
            className="button button--secondary"
          >
            <Headphones size={14} aria-hidden="true" />
            Last.fm
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </header>

      {error && (
        <div className="music-error">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{error}</span>
          <button type="button" onClick={() => void refresh()}>
            Try again
          </button>
        </div>
      )}

      <section className="bento music-top-bento" aria-label="Now playing and recent tracks">
        <div className="bento-cell music-now-cell">
          <div className="cell-bar">
            <span className="cell-label cell-label--accent">
              <Radio size={12} aria-hidden="true" /> Now playing
            </span>
          </div>

          {nowPlaying ? (
            <a
              href={nowPlaying.url}
              target="_blank"
              rel="noreferrer"
              className="now-playing"
            >
              <div className="now-playing__art">
                {nowPlaying.image ? (
                  <img src={nowPlaying.image} alt="" />
                ) : (
                  <Music2 size={24} aria-hidden="true" />
                )}
              </div>

              <div className="now-playing__info">
                <span className="now-playing__status">
                  <span />
                  Listening now
                </span>
                <h2>{nowPlaying.name}</h2>
                <p>{nowPlaying.artist}</p>
                {nowPlaying.album && <span>{nowPlaying.album}</span>}
              </div>

              <ArrowUpRight size={15} className="now-playing__external" aria-hidden="true" />
            </a>
          ) : (
            <div className="now-playing now-playing--empty">
              <div className="now-playing__empty-icon">
                <Music2 size={20} aria-hidden="true" />
              </div>
              <div>
                <h2>Nothing playing</h2>
                <p>Probably doing something else right now.</p>
              </div>
            </div>
          )}
        </div>

        <div className="bento-cell music-recent-cell">
          <div className="cell-bar">
            <span className="cell-label">
              <Play size={11} aria-hidden="true" /> Recent tracks
            </span>
            <span className="cell-label tabular">{recentTracks.length}</span>
          </div>

          <div className="recent-tracks">
            {recentTracks.slice(0, 8).map((track, index) => (
              <a
                key={`${track.url}-${index}`}
                href={track.url}
                target="_blank"
                rel="noreferrer"
                className="recent-track"
              >
                <div className="recent-track__art">
                  {track.image ? (
                    <img src={track.image} alt="" loading="lazy" />
                  ) : (
                    <Music2 size={14} aria-hidden="true" />
                  )}
                </div>

                <div className="recent-track__info">
                  <strong>{track.name}</strong>
                  <span>{track.artist}</span>
                </div>

                {track.isPlaying && (
                  <span className="recent-track__live">LIVE</span>
                )}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="music-period-bar">
        <span className="cell-label">Listening history · Top charts</span>

        <div className="filter-chips" role="group" aria-label="Time period">
          {periods.map((item) => (
            <button
              key={item.value}
              type="button"
              className={`filter-chip ${
                period === item.value ? "filter-chip--active" : ""
              }`}
              onClick={() => setPeriod(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <section className="bento music-charts-bento" aria-label="Top artists and tracks">
        <div className="bento-cell">
          <div className="cell-bar">
            <span className="cell-label">Top artists</span>
            <Music2 size={14} className="music-card__icon" aria-hidden="true" />
          </div>

          <div className="ranked-list">
            {topArtists.map((artist, index) => (
              <a
                key={artist.url}
                href={artist.url}
                target="_blank"
                rel="noreferrer"
                className="ranked-row"
              >
                <span className="ranked-row__rank tabular">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="ranked-row__image">
                  {artist.image ? (
                    <img src={artist.image} alt="" loading="lazy" />
                  ) : (
                    artist.name.charAt(0)
                  )}
                </div>

                <div className="ranked-row__info">
                  <strong>{artist.name}</strong>
                  <span className="tabular">{formatNumber(artist.playcount)} plays</span>
                </div>

                <ArrowUpRight size={13} className="ranked-row__ext" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="bento-cell">
          <div className="cell-bar">
            <span className="cell-label">Top tracks</span>
            <Play size={14} className="music-card__icon" aria-hidden="true" />
          </div>

          <div className="ranked-list">
            {topTracks.map((track, index) => (
              <a
                key={track.url}
                href={track.url}
                target="_blank"
                rel="noreferrer"
                className="ranked-row"
              >
                <span className="ranked-row__rank tabular">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="ranked-row__image">
                  {track.image ? (
                    <img src={track.image} alt="" loading="lazy" />
                  ) : (
                    <Music2 size={14} aria-hidden="true" />
                  )}
                </div>

                <div className="ranked-row__info">
                  <strong>{track.name}</strong>
                  <span>{track.artist}</span>
                </div>

                <ArrowUpRight size={13} className="ranked-row__ext" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bento music-albums-bento" aria-label="Top albums">
        <div className="bento-cell">
          <div className="cell-bar">
            <span className="cell-label">Top albums</span>
            <Disc3 size={14} className="music-card__icon" aria-hidden="true" />
          </div>

          <div className="album-grid">
            {topAlbums.map((album) => (
              <a
                key={album.url}
                href={album.url}
                target="_blank"
                rel="noreferrer"
                className="album"
              >
                <div className="album__image">
                  {album.image ? (
                    <img src={album.image} alt="" loading="lazy" />
                  ) : (
                    <Disc3 size={22} aria-hidden="true" />
                  )}
                </div>

                <strong>{album.name}</strong>
                <span>{album.artist}</span>
                <small className="tabular">
                  {formatNumber(album.playcount)} plays
                </small>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
