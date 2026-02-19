import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import VideoCard from "./videoCard";
import Shimmer from "./shimmer";
import { Search } from "lucide-react";

export default function SearchFeed() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [error, setError] = useState(null);
  const [resultCount, setResultCount] = useState(0);
  const { searchTerm } = useParams();

  const fetchSearchResults = async (pageToken = null) => {
    if (!pageToken) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }
    
    try {
      setError(null);
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchTerm}&maxResults=20&type=video&pageToken=${pageToken || ""}&key=${import.meta.env.VITE_RAPIDAPI_KEY}`
      );

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }

      const formattedVideos = data.items.map((item) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        channel: item.snippet.channelTitle,
        thumbnail: item.snippet.thumbnails.high.url,
      }));

      if (pageToken) {
        setVideos((prev) => [...prev, ...formattedVideos]);
      } else {
        setVideos(formattedVideos);
        setResultCount(data.pageInfo?.totalResults || 0);
      }

      setNextPageToken(data.nextPageToken || null);
    } catch (err) {
      console.error("Search API Error:", err);
      setError(err.message || "Failed to fetch search results");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    if (searchTerm) {
      fetchSearchResults();
    }
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Search Header */}
      <div className="bg-gray-900 border-b border-gray-800 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Search size={24} className="text-gray-400" />
            <h1 className="text-2xl font-bold">{searchTerm}</h1>
          </div>
          <p className="text-gray-400">
            {resultCount > 0 
              ? `About ${resultCount.toLocaleString()} results` 
              : "Loading results..."}
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-7xl mx-auto px-6 py-4 bg-red-900 bg-opacity-30 border border-red-700 rounded-lg m-4">
          <p className="text-red-400">⚠️ {error}</p>
        </div>
      )}

      {/* Video Grid */}
      <div className="max-w-7xl mx-auto p-6">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array(12)
              .fill(0)
              .map((_, i) => <Shimmer key={i} />)}
          </div>
        ) : videos.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
              {videos.map((v) => (
                <VideoCard key={v.id} {...v} />
              ))}
            </div>

            {/* Load More Button */}
            {nextPageToken && (
              <div className="flex justify-center py-8">
                <button
                  onClick={() => fetchSearchResults(nextPageToken)}
                  disabled={loadingMore}
                  className="bg-gray-800 hover:bg-gray-700 disabled:bg-gray-700 disabled:opacity-50 px-8 py-3 rounded-lg font-semibold transition flex items-center gap-2"
                >
                  {loadingMore ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-white"></div>
                      Loading...
                    </>
                  ) : (
                    "Load More"
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold mb-2">No results found</h2>
            <p className="text-gray-400">
              Try searching for something else or check your spelling
            </p>
          </div>
        )}
      </div>
    </div>
  );
}