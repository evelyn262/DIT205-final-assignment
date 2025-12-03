import prisma from "@/lib/prisma";
import { auth } from "@/auth";

// GET — Read all posts
export async function GET() {
  const posts = await prisma.post.findMany({
    include: { user: true },
    orderBy: { id: "desc" },
  });

  return Response.json(posts);
}

// POST — Create a post
export async function POST(request) {
  const session = await auth();
  if (!session) return new Response("Unauthorized", { status: 401 });

  const { title, content } = await request.json();

  const newPost = await prisma.post.create({
    data: {
      title,
      content,
      userId: parseInt(session.user.id),
    },
  });

  return Response.json(newPost);
}

// PUT — Update a post
export async function PUT(request) {
  const session = await auth();
  if (!session) return new Response("Unauthorized", { status: 401 });

  const { id, title, content } = await request.json();

  const updated = await prisma.post.update({
    where: { id },
    data: { title, content },
  });

  return Response.json(updated);
}

export async function DELETE(request) {
  const session = await auth();
  if (!session) return new Response("Unauthorized", { status: 401 });

  const { id } = await request.json();

  await prisma.post.delete({
    where: { id },
  });

  return Response.json({ message: "Post deleted" });
}
