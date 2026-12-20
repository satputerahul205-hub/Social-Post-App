
import { useState } from 'react';
import axios from 'axios';
import './PostCard.css';

function PostCard({ post }) {
  const [comment, setComment] = useState('');
  const [likes, setLikes] = useState(post.likes);
  const [comments, setComments] = useState(post.comments);

  const handleLike = async () => {
    try {
      const token = localStorage.getItem('token');

      await axios.post(
        `https://social-post-app-97xm.onrender.com/api/posts/like/${post._id}`,
        {},
        {
          headers: { Authorization: token }
        }
      );

      setLikes([...likes, 'liked']);

    } catch (error) {
      alert(error.response?.data?.message || 'Like failed');
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');

      await axios.post(
        `https://social-post-app-97xm.onrender.com/api/posts/comment/${post._id}`,
        { text: comment },
        {
          headers: { Authorization: token }
        }
      );

      setComments([
        ...comments,
        {
          text: comment,
          user: { username: localStorage.getItem('username') }
        }
      ]);

      setComment('');

    } catch (error) {
      alert(error.response?.data?.message || 'Comment failed');
    }
  };

  return (
    <div className="post-card">
      <h3>{post.user?.username}</h3>

      <p>{post.content}</p>

      {post.image && (
        <img src={post.image} alt="Post" width="300" />
      )}

      <p>
        Likes: {likes.length} |
        Comments: {comments.length}
      </p>

      <div className="comments-section">
        <h4>Comments</h4>

        {comments.map((comment, index) => (
          <p key={index}>
            <b>{comment.user?.username || 'User'}:</b> {comment.text}
          </p>
        ))}
      </div>

      <button onClick={handleLike}>Like</button>

      <form onSubmit={handleComment}>
        <input
          type="text"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />

        <button type="submit">Comment</button>
      </form>
    </div>
  );
}

export default PostCard;
