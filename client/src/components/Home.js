import React from 'react';
import Post from './Post';

const Home = () => {
  // Suppose we have some posts fetched from an API
  const posts = [
    { id: 1, imageUrl: 'image1.jpg', likes: 10 },
    { id: 2, imageUrl: 'image2.jpg', likes: 5 },
  ];

  return (
    <div className="home">
      {posts.map(post => (<Post key={post.id} imageUrl={post.imageUrl} likes={post.likes} />))}
    </div>
  );
};

export default Home;
