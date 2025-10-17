import React, { useState } from "react";
import { FaHeart, FaImage, FaPaperPlane } from "react-icons/fa";

function ArenaFeed() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: "Brenda",
      time: "2h ago",
      text: "Completed a 50-min deep focus session 💪 #FocusArena",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
      likes: 8,
    },
    {
      id: 2,
      user: "Kamate",
      time: "4h ago",
      text: "Hit 100 Focus Points today! 🎯",
      image: null,
      likes: 15,
    },
  ]);

  const [newPost, setNewPost] = useState({ text: "", image: "" });
  const [preview, setPreview] = useState(null);

  // handle new post submit
  const handlePost = () => {
    if (!newPost.text.trim() && !newPost.image) return;
    const newEntry = {
      id: Date.now(),
      user: "You",
      time: "Just now",
      text: newPost.text,
      image: preview,
      likes: 0,
    };
    setPosts([newEntry, ...posts]);
    setNewPost({ text: "", image: "" });
    setPreview(null);
  };

  // handle image upload preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // handle like click
  const handleLike = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-900 text-white py-8 px-4 md:px-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">
        🏆 Focus Arena Feed
      </h1>

      {/* Create Post Box */}
      <div className="max-w-2xl mx-auto bg-indigo-900/40 backdrop-blur-md border border-indigo-700 rounded-2xl p-4 mb-10 shadow-lg">
        <textarea
          value={newPost.text}
          onChange={(e) => setNewPost({ ...newPost, text: e.target.value })}
          placeholder="Share your latest focus achievement..."
          className="w-full p-3 rounded-xl bg-indigo-950/60 text-white focus:ring-2 focus:ring-indigo-400 outline-none resize-none h-28 mb-3"
        />

        {preview && (
          <div className="mb-3">
            <img
              src={preview}
              alt="Preview"
              className="w-full rounded-xl max-h-64 object-cover"
            />
          </div>
        )}

        <div className="flex justify-between items-center">
          <label className="flex items-center gap-2 cursor-pointer hover:text-indigo-300">
            <FaImage />
            <span>Photo</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>

          <button
            onClick={handlePost}
            className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 px-5 py-2 rounded-xl font-semibold transition-all"
          >
            <FaPaperPlane /> Post
          </button>
        </div>
      </div>

      {/* Feed Section */}
      <div className="max-w-2xl mx-auto space-y-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-indigo-900/30 border border-indigo-800 rounded-2xl p-4 shadow-lg"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold text-lg">{post.user}</h2>
              <span className="text-sm text-gray-400">{post.time}</span>
            </div>
            <p className="text-gray-200 mb-3">{post.text}</p>
            {post.image && (
              <img
                src={post.image}
                alt="Post"
                className="w-full rounded-xl max-h-72 object-cover mb-3"
              />
            )}
            <button
              onClick={() => handleLike(post.id)}
              className="flex items-center gap-2 text-pink-400 hover:text-pink-500 transition-all"
            >
              <FaHeart /> {post.likes}
            </button>
          </div>
        ))}

        {posts.length === 0 && (
          <p className="text-center text-gray-400">
            No posts yet. Be the first to share your progress! 💪
          </p>
        )}
      </div>
    </div>
  );
}

export default ArenaFeed;
