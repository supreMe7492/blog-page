import { useOutletContext } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import styles from "../styles/home.module.css";
function Home() {
  const posts = useOutletContext();
  const nav = useNavigate();

  return (
    <div className={styles.page}>
      {/* LEFT EMPTY SPACE */}
      <div />

      {/* CENTER CONTENT */}
      <div className={styles.main}>
        <div className={styles.gridBox}>
          {posts.map((post) => (
            <div key={post.id} className={styles.card}>
              <div className={styles.head}>{post.title}</div>

              <div className={styles.content}>
                {post.content.length > 140
                  ? post.content.slice(0, 140) + "..."
                  : post.content}
              </div>

              <button
                onClick={() => nav(`view/${post.id}`)}
                className={styles.button}
              >
                View
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT EMPTY SPACE */}
      <div />
    </div>
  );
}

export default Home;
