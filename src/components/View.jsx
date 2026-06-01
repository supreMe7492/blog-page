import { useParams, useOutletContext, useNavigate } from "react-router-dom";
import styles from "../styles/view.module.css";

function View() {
  const { id } = useParams();
  const posts = useOutletContext();
  const nav = useNavigate();
  const post = posts.find((post) => post.id == id);
  console.log(post);
  console.log(id);

  if (!post) {
    return <div className={styles.notFound}>Post not found</div>;
  }

  const publishedDate = new Date(post.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className={styles.container}>
      <button className={styles.backButton} onClick={() => nav("/")}>
        ← Back
      </button>

      <div className={styles.postWrapper}>
        <div
          className={
            post.published ? styles.publishedBadge : styles.unpublishedBadge
          }
        >
          {post.published ? "Published ✓" : "Unpublished"}
        </div>
        <div className={styles.title}>{post.title}</div>

        <div className={styles.metadata}>
          <span className={styles.author}>
            By <strong>{post.author?.name}</strong>
          </span>
          <span className={styles.date}>{publishedDate}</span>
        </div>

        <div className={styles.content}>{post.content}</div>
      </div>
    </div>
  );
}

export default View;
