"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import Hls from "hls.js";

export default function VideoPlayer({ movie }) {
  const [currentServer, setCurrentServer] = useState(0);
  const [currentEpisode, setCurrentEpisode] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [loading, setLoading] = useState(true);

  const videoRef = useRef(null);
  const hlsRef = useRef(null);

  // ===== GỘP TRAILER + SERVER =====
  const allServers = useMemo(() => {
    if (!movie) return [];
    if (movie.trailer_url) {
      return [
        {
          server_name: "Trailer",
          server_data: [
            {
              name: "Trailer",
              slug: "trailer",
              link_embed: movie.trailer_url,
            },
          ],
        },
        ...(movie.episodes || []),
      ];
    }
    return movie.episodes || [];
  }, [movie]);

  const episode = allServers?.[currentServer]?.server_data?.[currentEpisode];

  // ===== BUILD URL =====
  const videoUrl = useMemo(() => {
    if (!episode) return "";

    // Check if trailer is YouTube first
    if (episode.link_embed) {
      let url = episode.link_embed;
      
      // If YouTube, always use iframe
      if (url.includes("youtube.com") || url.includes("youtu.be")) {
        if (url.includes("youtube.com/watch?v=")) {
          return url.replace("watch?v=", "embed/");
        }
        if (url.includes("youtu.be/")) {
          return url.replace("youtu.be/", "youtube.com/embed/");
        }
        return url;
      }
    }

    // For non-YouTube: prioritize m3u8
    if (!hasError && episode.link_m3u8) return episode.link_m3u8;

    // Fallback to embed
    if (episode.link_embed) return episode.link_embed;

    return "";
  }, [episode, hasError]);

  // reset khi đổi tập
  useEffect(() => {
    setHasError(false);
    setLoading(true);
  }, [currentServer, currentEpisode]);

  // ===== PLAYER ENGINE =====
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoUrl) return;

    // clear cũ
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    video.pause();
    video.removeAttribute("src");
    video.load();

    // ===== HLS STREAM =====
    if (videoUrl.includes(".m3u8")) {
      if (Hls.isSupported()) {
        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
        });

        // ANTI TREO LOADING
        const failSafe = setTimeout(() => {
          setLoading(false);
        }, 4000);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          clearTimeout(failSafe);
          setLoading(false);
          video.play().catch(() => {});
        });

        hls.on(Hls.Events.ERROR, (_, data) => {
          if (data.fatal) {
            setHasError(true);
            setLoading(false);
          }
        });

        hls.loadSource(videoUrl);
        hls.attachMedia(video);
        hlsRef.current = hls;
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = videoUrl;
        video.onloadeddata = () => setLoading(false);
      }
    } else {
      // iframe thì tự xử onLoad bên dưới
      setLoading(false);
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [videoUrl]);

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-green-500">🎬 Xem Phim</h3>

      {/* PLAYER */}
      <div className="relative">
        {videoUrl ? (
          videoUrl.includes(".m3u8") && !hasError ? (
            <video
              key={videoUrl}
              ref={videoRef}
              controls
              autoPlay
              playsInline
              className="w-full aspect-video bg-black rounded-xl border-2 border-green-500/30 shadow-2xl shadow-green-500/20"
            />
          ) : (
            <iframe
              key={videoUrl}
              src={videoUrl}
              className="w-full aspect-video bg-black rounded-xl border-2 border-green-500/30 shadow-2xl shadow-green-500/20"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              title={`${movie?.name} - ${episode?.name}`}
              onLoad={() => setLoading(false)}
            />
          )
        ) : (
          <div className="w-full aspect-video bg-black rounded-xl flex items-center justify-center text-gray-400">
            Không có video
          </div>
        )}

        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-green-400 font-semibold">
            Đang tải tập phim...
          </div>
        )}
      </div>

      {/* DANH SÁCH TẬP */}
      {allServers.map((server, sIdx) => (
        <div key={sIdx}>
          <h4 className="text-lg font-bold text-green-400 mb-2">
            Server: {server.server_name}
          </h4>

          <div className="flex flex-wrap gap-2 p-2 bg-linear-to-br from-green-950/50 to-gray-900 rounded-xl border border-green-500/20">
            {server.server_data.map((ep, eIdx) => {
              const active = sIdx === currentServer && eIdx === currentEpisode;

              return (
                <button
                  key={ep.slug}
                  onClick={() => {
                    setCurrentServer(sIdx);
                    setCurrentEpisode(eIdx);
                  }}
                  className={`px-4 py-2 cursor-pointer rounded-lg min-w-[60px] text-sm font-semibold transition-all
                    ${
                      active
                        ? "bg-linear-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/40"
                        : "bg-gray-800 text-gray-200 hover:bg-green-600 hover:text-white"
                    }`}
                >
                  {ep.name}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
