import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export async function GET(req) {
  const { id } = req.params;
  const post = await prisma.post.findUnique({
    where: { id: parseInt(id) },
    include: { user: { select: { id: true, name: true, email: true } } },
  });
  if (!post) return new Response(JSON.stringify({ message: "Post not found" }), { status: 404 });
  return new Response(JSON.stringify(post), { status: 200 });
}

export async function PUT(req) {
  const session = await getServerSession(authOptions);
  if (!session) return new Response(JSON.stringify({ message: "Unauthorized" }), { status: 401 });

  const { id } = req.params;
  const { title, content } = await req.json();

  const post = await prisma.post.findUnique({ where: { id: parseInt(id) } });
  if (!post) return new Response(JSON.stringify({ message: "Post not found" }), { status: 404 });
  if (post.userId !== parseInt(session.user.id)) return new Response(JSON.stringify({ message: "Forbidden" }), { status: 403 });

  const updated = await prisma.post.update({
    where: { id: parseInt(id) },
    data: { title, content },
  });

  return new Response(JSON.stringify(updated), { status: 200 });
}

export async function DELETE(req) {
  const session = await getServerSession(authOptions);
  if (!session) return new Response(JSON.stringify({ message: "Unauthorized" }), { status: 401 });

  const { id } = req.params;
  const post = await prisma.post.findUnique({ where: { id: parseInt(id) } });
  if (!post) return new Response(JSON.stringify({ message: "Post not found" }), { status: 404 });
  if (post.userId !== parseInt(session.user.id)) return new Response(JSON.stringify({ message: "Forbidden" }), { status: 403 });

  await prisma.post.delete({ where: { id: parseInt(id) } });
  return new Response(JSON.stringify({ message: "Deleted successfully" }), { status: 200 });
}
