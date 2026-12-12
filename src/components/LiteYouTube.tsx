import { useState } from 'react';
import { Play } from 'lucide-react';

interface LiteYouTubeProps {
  youtubeId: string;
  title: string;
}

/**
 * サムネイル画像だけを先に表示し、タップされたときに YouTube の埋め込みを読み込む。
 * 一覧に iframe を何十個も並べると重くなるため、その代わりに使う。
 */
export function LiteYouTube({ youtubeId, title }: LiteYouTubeProps) {
  const [isActive, setIsActive] = useState(false);

  if (isActive) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&playsinline=1&autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      className="lite-yt"
      onClick={() => setIsActive(true)}
      aria-label={`動画を再生: ${title}`}
    >
      <img
        className="lite-yt-thumb"
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <span className="lite-yt-play" aria-hidden="true">
        <Play size={26} fill="currentColor" />
      </span>
    </button>
  );
}
