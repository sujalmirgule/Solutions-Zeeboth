import { prisma } from "@/lib/prisma";
import { PostsManagerClient } from "@/components/admin/PostsManagerClient";

export default async function AdminPostsPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
    include: { service: true, industry: true, saasProduct: true },
  });

  return <PostsManagerClient initialPosts={JSON.parse(JSON.stringify(posts))} />;
}

