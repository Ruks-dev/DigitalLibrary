import { Heart } from "lucide-react";
import PageHeading from "../components/common/PageHeading";
import CommunityFeed from "../components/community/CommunityFeed";

export default function Community({ posts, onLike, onAdd }) {
  return (
    <>
      <PageHeading
        eyebrow="A COMMUNITY OF STORY LOVERS"
        title="The reading room"
        description="A little corner to share the stories that stay with us."
        action={onAdd}
        actionLabel="Share a recommendation"
      />
      <div className="community-intro">
        <div className="community-intro-icon"><Heart size={20} /></div>
        <div><b>Stories bring us together.</b><p>Discover a new favourite through the eyes of another reader.</p></div>
        <div className="reader-count"><strong>{posts.length}</strong><span>shared stories</span></div>
      </div>
      <CommunityFeed posts={posts} onLike={onLike} />
    </>
  );
}
