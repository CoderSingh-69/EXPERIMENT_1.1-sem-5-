import { useState } from "react";

function PostComposer() {
  const [post, setPost] = useState("");
  const [platform, setPlatform] = useState("Twitter");

  const limits = {
    Twitter: 280,
    Facebook: 63206,
    Instagram: 2200,
    LinkedIn: 3000,
  };

  const limit = limits[platform];
  const remaining = limit - post.length;

  return (
    <div style={{ width: "500px", margin: "30px auto" }}>
      <h2>Dynamic Post Composer</h2>

      <label>Select Platform:</label>

      <br />

      <select
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
      >
        <option>Twitter</option>
        <option>Facebook</option>
        <option>Instagram</option>
        <option>LinkedIn</option>
      </select>

      <br />
      <br />

      <textarea
        rows="8"
        cols="50"
        placeholder="Write your post..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      <p>
        Characters: {post.length}/{limit}
      </p>

      {remaining < 0 ? (
        <p style={{ color: "red" }}>
          Character limit exceeded by {-remaining} characters.
        </p>
      ) : (
        <p style={{ color: "green" }}>
          Remaining characters: {remaining}
        </p>
      )}

      <br />

      <label>Upload Media:</label>

      <input type="file" />

      <br />
      <br />

      <button disabled={remaining < 0}>
        Publish
      </button>
    </div>
  );
}

export default PostComposer;