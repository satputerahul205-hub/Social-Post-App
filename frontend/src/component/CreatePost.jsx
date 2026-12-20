
import { useState } from 'react';
import axios from 'axios';
import './CreatePost.css';
import { useNavigate } from 'react-router-dom';

function CreatePost() {
  const [content, setContent] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
   const navigate = useNavigate();
  const handlePost = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');

    try {
      let imageUrl = '';

      // Upload image to Cloudinary
      if (selectedImage) {
        const formData = new FormData();

        formData.append('file', selectedImage);
        formData.append('upload_preset', 'social-posts');

        const uploadResponse = await axios.post(
          'https://api.cloudinary.com/v1_1/tsmasm1i/image/upload',
          formData
        );

        imageUrl = uploadResponse.data.secure_url;
      }

      // Save post in MongoDB
      const response = await axios.post(
        'https://social-post-app-97xm.onrender.com/api/posts/create',
        {
          content,
          image: imageUrl
        },
        {
          headers: {
            Authorization: token
          }
        }
      );

      setContent('');
      setSelectedImage(null);
      navigate('/');

    } catch (error) {
      alert(error.response?.data?.message || 'Post creation failed');
    }
  };

  return (
    <div className="create-post">
      <h2>Create New Post</h2>

      <form onSubmit={handlePost}>
        <textarea
          placeholder="What's on your mind?"
          rows="4"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <br />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setSelectedImage(e.target.files[0])}
        />

        <br />

        <button type="submit">Post</button>
      </form>
    </div>
  );
}

export default CreatePost;
