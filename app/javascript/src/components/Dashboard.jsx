import React, { useState, useEffect } from "react";

import PageLoader from "./commons/PageLoader";
import PostCard from "./PostCard";
import SideBar from "./SideBar";

import postsApi from "../apis/posts";

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const {
        data: { posts },
      } = await postsApi.fetch();
      setPosts(posts);
      setLoading(false);
    } catch (error) {
      logger.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="flex flex-row">
      <SideBar />
      <div className="m-4 flex flex-col">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
