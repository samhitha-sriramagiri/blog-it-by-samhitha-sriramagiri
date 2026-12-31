import React from "react";

import { Typography } from "@bigbinary/neetoui";

const PostCard = ({ post }) => (
  <div className="border-bottom w-3/4 border">
    <Typography style="h2">{post.title}</Typography>
    <Typography>{post.description}</Typography>
  </div>
);

export default PostCard;
