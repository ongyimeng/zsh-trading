import { notFound } from "next/navigation";

// Routes unknown nested paths (e.g. /zh/foo) to app/[lang]/not-found.tsx.
export default function CatchAll() {
  notFound();
}
