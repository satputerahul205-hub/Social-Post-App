
import { useState, useEffect } from 'react';
import axios from 'axios';
import PostCard from '../component/PostCard.jsx';
import './Feed.css';

function Feed() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(
        'https://social-post-app-97xm.onrender.com/api/posts'
      );

      setPosts(response.data);

    } catch (error) {
      console.log('Error fetching posts:', error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="feed-container">
      <h2>Public Feed</h2>
      <p className="feed-subtitle">
        See what everyone is sharing
      </p>

      {posts.length === 0 ? (
        <p className="no-posts">No posts available. Be the first to share!</p>
      ) : (
        posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))
      )}
    </div>
  );
}

export default Feed;
