import CommunityPost from "./CommunityPost";

export default function CommunityFeed({ posts, onLike }) {
  return (
    <div className="community-feed">
      {posts.map(post => <CommunityPost key={post.id} post={post} onLike={onLike} />)}
    </div>
  );
}
