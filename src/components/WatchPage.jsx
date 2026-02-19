import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ThumbsUp, ThumbsDown, Share2, Flag } from "lucide-react";

export default function WatchPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [relatedVideos, setRelatedVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDescription, setShowDescription] = useState(false);

  useEffect(() => {
    async function fetchVideoData() {
      try {
        // Fetch main video details
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${id}&key=${
            import.meta.env.VITE_RAPIDAPI_KEY
          }`
        );
        const data = await response.json();
        if (data.items && data.items[0]) {
          const videoData = data.items[0];
          setVideo({
            id: videoData.id,
            title: videoData.snippet.title,
            channel: videoData.snippet.channelTitle,
            thumbnail: videoData.snippet.thumbnails.high.url,
            views: videoData.statistics.viewCount,
            likes: videoData.statistics.likeCount,
            description: videoData.snippet.description,
            publishedAt: new Date(videoData.snippet.publishedAt).toLocaleDateString(),
          });
        }

        // Fetch related videos
        const relatedResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=US&maxResults=10&key=${
            import.meta.env.VITE_RAPIDAPI_KEY
          }`
        );
        const relatedData = await relatedResponse.json();
        if (relatedData.items) {
          const formatted = relatedData.items.map((v) => ({
            id: v.id,
            title: v.snippet.title,
            channel: v.snippet.channelTitle,
            thumbnail: v.snippet.thumbnails.high.url,
          }));
          setRelatedVideos(formatted);
        }
      } catch (error) {
        console.error("Error fetching video:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchVideoData();
  }, [id]);

  if (loading) {
    return (
      <div className="w-full h-screen bg-gray-950 flex items-center justify-center text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-red-600 mx-auto mb-4"></div>
          <p>Loading video...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="flex gap-6 p-4 max-w-full">
        {/* Main Video Section */}
        <div className="flex-1 min-w-0">
          {/* Video Player */}
          <div className="w-full aspect-video bg-black rounded-lg overflow-hidden mb-4">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${id}?autoplay=1`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          {/* Video Title */}
          {video && (
            <>
              <h1 className="text-2xl font-bold mb-4 break-words">{video.title}</h1>

              {/* Video Info Bar */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-700">
                <div className="flex items-center gap-4">
                  {/* Channel Info */}
                  <div>
                    <p className="font-semibold text-lg">{video.channel}</p>
                    <p className="text-sm text-gray-400">{video.views} views • {video.publishedAt}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 items-center">
                  <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-full transition">
                    <ThumbsUp size={20} />
                    <span>{video.likes || "0"}</span>
                  </button>
                  <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-full transition">
                    <ThumbsDown size={20} />
                  </button>
                  <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-full transition">
                    <Share2 size={20} />
                    <span>Share</span>
                  </button>
                  <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-full transition">
                    <Flag size={20} />
                  </button>
                </div>
              </div>

              {/* Channel Subscribe Section */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-700">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center font-bold">
                    {video.channel[0]}
                  </div>
                  <div>
                    <p className="font-semibold">{video.channel}</p>
                    <p className="text-sm text-gray-400">1.2M subscribers</p>
                  </div>
                </div>
                <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-full font-semibold transition">
                  Subscribe
                </button>
              </div>

              {/* Description */}
              <div className="bg-gray-900 rounded-lg p-4 mb-6">
                <p className={`text-sm whitespace-pre-wrap ${!showDescription ? "line-clamp-3" : ""}`}>
                  {video.description}
                </p>
                <button
                  onClick={() => setShowDescription(!showDescription)}
                  className="text-blue-400 mt-2 text-sm hover:text-blue-300"
                >
                  {showDescription ? "Show less" : "Show more"}
                </button>
              </div>
              {/* Comments Section */}
              <div className="bg-gray-900 rounded-lg p-4 mt-6">
                <h2 className="text-lg font-bold mb-6">{Math.floor(Math.random() * 10000)} Comments</h2>
                
                {/* Add Comment */}
                <div className="flex gap-4 mb-8 pb-6 border-b border-gray-700">
                  <div className="w-10 h-10 bg-gray-600 rounded-full flex-shrink-0"></div>
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Add a comment..."
                      className="w-full bg-transparent text-white text-sm border-b border-gray-600 pb-2 focus:outline-none focus:border-white transition"
                    />
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-6">
                  {[
                    {
                      author: "Tech Enthusiast",
                      replies: "2.4K",
                      likes: "523",
                      time: "2 weeks ago",
                      text: "This is exactly what I needed! The quality is amazing and very informative.",
                      hasReplies: true,
                    },
                    {
                      author: "Creator Hub",
                      replies: "1.8K",
                      likes: "412",
                      time: "1 week ago",
                      text: "Great tutorial! Worth watching till the end. Would love to see more content like this.",
                      hasReplies: true,
                    },
                    {
                      author: "Learning Path",
                      replies: "892",
                      likes: "267",
                      time: "5 days ago",
                      text: "Finally someone explained this properly. Thank you so much!",
                      hasReplies: false,
                    },
                    {
                      author: "Dev Community",
                      replies: "1.2K",
                      likes: "189",
                      time: "3 days ago",
                      text: "The step by step approach was really helpful. Looking forward to your next video.",
                      hasReplies: true,
                    },
                  ].map((comment, idx) => (
                    <div key={idx}>
                      <div className="flex gap-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-sm">
                          {comment.author[0]}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-sm">{comment.author}</span>
                            <span className="text-gray-400 text-xs">{comment.time}</span>
                          </div>
                          <p className="text-sm text-gray-300 mb-2">{comment.text}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-400">
                            <button className="flex items-center gap-1 hover:text-white transition">
                              <span>👍</span>
                              <span>{comment.likes}</span>
                            </button>
                            <button className="flex items-center gap-1 hover:text-white transition">
                              <span>👎</span>
                            </button>
                            <button className="hover:text-white transition">Reply</button>
                          </div>
                        </div>
                      </div>

                      {/* Replies Section */}
                      {comment.hasReplies && (
                        <div className="ml-14 mt-4 pt-4 border-l border-gray-700 pl-4">
                          <button className="text-blue-400 text-xs hover:text-blue-300 mb-3">
                            📌 View {comment.replies} replies
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
            </>
          )}
        </div>

        {/* Sidebar - Related Videos */}
        <div className="w-80 flex-shrink-0 sticky top-16 h-[calc(100vh-100px)] overflow-y-auto">
          <h3 className="font-bold text-lg mb-4">Recommended</h3>
          <div className="space-y-3 pr-2">
            {relatedVideos.map((v) => (
              <div
                key={v.id}
                onClick={() => navigate(`/watch/${v.id}`)}
                className="flex gap-3 hover:bg-gray-900 p-2 rounded cursor-pointer transition"
              >
                <img
                  src={v.thumbnail}
                  alt={v.title}
                  className="w-32 h-20 rounded object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold line-clamp-2">{v.title}</p>
                  <p className="text-xs text-gray-400 mt-1">{v.channel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
