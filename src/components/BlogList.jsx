import React, { useContext } from 'react';
import BlogContext from "../context/BlogContext";
import BlogForm from "./BlogForm";
import BlogItem from "./BlogItem";

const BlogList = () => {
    const { posts } = useContext(BlogContext);
  return (
    <div>
        <BlogForm />
        <div>
            {posts.length > 0 ? (
                posts.map((post) => <BlogItem key={post.id} post={post}/>)
            ):(
          <p className="text-gray-600 text-center">No posts yet. Add one!</p>
        )}
        </div>
    </div>
  );
}

export default BlogList
