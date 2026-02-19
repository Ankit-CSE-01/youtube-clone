import { useState, useEffect, useRef, useCallback } from 'react';
import VideoCard from './videoCard';
import Shimmer from './shimmer';

function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [pageToken, setPageToken] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef(null);

  const fetchVideos = useCallback(async (token = null) => {
    try {
      const queryParams = new URLSearchParams({
        part: 'snippet',
        chart: 'mostPopular',
        regionCode: 'US',
        maxResults: '20',
        key: import.meta.env.VITE_RAPIDAPI_KEY,
      });

      if (token) {
        queryParams.append('pageToken', token);
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?${queryParams}`
      );

      const data = await response.json();

      if (!data.items) {
        setHasMore(false);
        return;
      }

      const formattedVideos = data.items.map((video) => ({
        id: video.id,
        title: video.snippet.title,
        channel: video.snippet.channelTitle,
        thumbnail: video.snippet.thumbnails.high.url,
      }));

      if (token) {
        setVideos((prev) => [...prev, ...formattedVideos]);
      } else {
        setVideos(formattedVideos);
      }

      setPageToken(data.nextPageToken || null);
      setHasMore(!!data.nextPageToken);
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          !loading &&
          !loadingMore &&
          hasMore &&
          pageToken
        ) {
          fetchVideos(pageToken);
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [loading, loadingMore, hasMore, pageToken, fetchVideos]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {loading
            ? Array(8)
                .fill(0)
                .map((_, i) => <Shimmer key={i} />)
            : videos.map((v) => <VideoCard key={v.id} {...v} />)}
        </div>

        {/* Loading indicator for infinite scroll */}
        <div
          ref={observerTarget}
          className="flex justify-center items-center h-16 mt-8"
        >
          {loadingMore && (
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce delay-100"></div>
              <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce delay-200"></div>
            </div>
          )}
          {!hasMore && videos.length > 0 && (
            <p className="text-gray-400 text-center">No more videos to load</p>
          )}
        </div>
      </main>
    </div>
  );
}

export default Home;
