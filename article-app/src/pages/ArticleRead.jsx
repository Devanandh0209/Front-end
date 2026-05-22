import React from "react";

const ArticleRead = () => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        fontFamily: "Arial",
        maxWidth: "800px",
        margin: "auto",
      }}
    >
      {/* Category */}
      <p style={{ color: "#BD0004", fontWeight: "bold" }}>
        Construction Career
      </p>

      {/* Title */}
      <h1 style={{ fontSize: "28px", margin: "10px 0" }}>
        How to Become a Planning Engineer
      </h1>

      {/* Author */}
      <p style={{ color: "#4E4E4E" }}>
        By Trainer • Aug 10 • 5 min read
      </p>

      {/* Image */}
      <img
        src="https://images.unsplash.com/photo-1503387762-592deb58ef4e"
        alt="article"
        style={{
          width: "100%",
          margin: "15px 0",
          borderRadius: "10px",
        }}
      />

      {/* Content */}
      <p style={{ lineHeight: "1.8", marginTop: "15px" }}>
        Planning engineers play an important role in construction projects.
        They manage timelines, resources, and ensure project completion.
        They also coordinate between teams and ensure deadlines are met
        efficiently.
      </p>

      {/* Highlight */}
      <div
        style={{
          borderLeft: "5px solid #BD0004",
          background: "#ffe5e5",
          padding: "12px",
          margin: "20px 0",
        }}
      >
        🔥 Key Point: Planning skills are very important for career growth.
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        <button
          style={{
            padding: "8px 15px",
            border: "1px solid #BD0004",
            background: "white",
            color: "#BD0004",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          🔗 Share
        </button>

        <button
          style={{
            padding: "8px 15px",
            border: "1px solid #4E4E4E",
            background: "white",
            color: "#4E4E4E",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          🔖 Bookmark
        </button>
      </div>

      {/* CTA Button */}
      <button
        style={{
          background: "#BD0004",
          color: "#fff",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          display: "block",
          margin: "20px auto",
          cursor: "pointer",
        }}
      >
        Explore Related Course
      </button>

      {/* Related Articles */}
      <div style={{ marginTop: "40px" }}>
        <h3>Related Articles</h3>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            borderRadius: "8px",
            marginTop: "10px",
          }}
        >
          <p style={{ fontWeight: "bold" }}>
            Beginner Guide to Construction Planning
          </p>
          <p style={{ color: "#4E4E4E" }}>
            Learn basics of planning engineering...
          </p>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            borderRadius: "8px",
            marginTop: "10px",
          }}
        >
          <p style={{ fontWeight: "bold" }}>
            Top Skills for Civil Engineers
          </p>
          <p style={{ color: "#4E4E4E" }}>
            Important skills to grow your career...
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArticleRead;