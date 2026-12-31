import React, { useState, useEffect } from "react";

import { Typography } from "@bigbinary/neetoui";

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
    <div className="flex min-h-screen bg-white">
      <SideBar />
      <main className="flex-1 px-10 py-10">
        <div className="max-w-5xl">
          <Typography className="mb-8 font-bold tracking-tight" style="h1">
            Blog posts
          </Typography>
          <div className="flex flex-col">
            {posts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
