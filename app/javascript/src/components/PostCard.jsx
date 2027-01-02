import React from "react";

import { Typography } from "@bigbinary/neetoui";
import dayjs from "dayjs";

const PostCard = ({ post }) => (
  <article className="border-b py-6">
    <Typography className="font-semibold" style="h3">
      {post.title}
    </Typography>
    <Typography className="mt-2 line-clamp-2 text-gray-600" style="body2">
      {post.description}
    </Typography>
    <Typography className="mt-2 text-gray-400" style="body3">
      {dayjs(post.created_at).format("D MMMM YYYY")}
    </Typography>
  </article>
);

export default PostCard;
