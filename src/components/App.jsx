import "../styles/App.css";

import { getPublishedPosts, getPublishedPost } from "./services/Dashboard";

function App() {
  async function check() {
    const posts = await getPublishedPosts();
    const post = await getPublishedPost(14);
    console.log(posts);
    console.log(post);
  }
  return <h1 onClick={check}> hello world!</h1>;
}

export default App;
