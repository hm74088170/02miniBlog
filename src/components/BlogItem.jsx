import  { useContext } from "react";
import BlogContext from "../context/BlogContext";

function BlogItem({ post }) {
  const { deletePost } = useContext(BlogContext)

  return(
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-bold text-lg">{post.title}</h3>
      <p className="text-gray-700">{post.content}</p>
      <button onClick = {() => deletePost(post.id)}
      className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
}

export default BlogItem;
