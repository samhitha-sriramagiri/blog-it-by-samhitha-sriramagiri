import React from "react";

import { Typography } from "@bigbinary/neetoui";

const PostCard = ({ post }) => (
  <article className="border-b py-6">
    <Typography className="font-semibold" style="h3">
      {post.title}
    </Typography>
    <Typography className="mt-2 line-clamp-2 text-gray-600" style="body2">
      {post.description}
    </Typography>
  </article>
);

export default PostCard;
