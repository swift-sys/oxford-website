import { next } from "@vercel/functions";

export const config = {
  runtime: "nodejs",
  matcher: "/:path*",
};

export default async function middleware(): Promise<Response> {
  return next();
}
