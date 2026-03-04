import React from 'react';

const Post = ({ imageUrl, likes }) => {
  return (
    <div className="post">
      <img src={imageUrl} alt="Post" />
      <div className="likes">Likes: {likes}</div>
    </div>
  );
};

export default Post;
