import { BookOpen, Heart, MoreHorizontal } from "lucide-react";

export default function CommunityPost({ post, onLike }) {
  return (
    <article className="post-card">
      <div className="post-header">
        <div className="avatar">{post.name.charAt(0)}</div>
        <div className="post-user"><b>{post.name}</b><span>{post.handle} · {post.time}</span></div>
        <button className="icon-button" aria-label="More options"><MoreHorizontal size={19} /></button>
      </div>
      <p className="post-text">{post.text}</p>
      <div className="post-book">
        <img src={post.cover} alt="" onError={event => { event.currentTarget.style.visibility = "hidden"; }} />
        <div><span className="eyebrow">RECOMMENDED READ</span><h3>{post.title}</h3><p>by {post.author}</p></div>
        <BookOpen className="post-book-icon" size={20} />
      </div>
      <div className="post-actions">
        <button className={post.liked ? "liked" : ""} onClick={() => onLike(post.id)}>
          <Heart size={17} fill={post.liked ? "currentColor" : "none"} /> {post.likes} appreciations
        </button>
        <span>♡ shared with the reading room</span>
      </div>
    </article>
  );
}
