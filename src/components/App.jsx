import "../styles/App.css";
import { useEffect, useState } from "react";
import { getPublishedPosts } from "./services/Dashboard";
import { Outlet } from "react-router-dom";
function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const data = await getPublishedPosts();
      console.log(data);
      setPosts(data);
    };
    fetchPosts();
  }, [setPosts]);
  return <Outlet context={posts} />;
}

export default App;
