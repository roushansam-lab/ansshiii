"use client";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";
/** Re-mounts on every route change: smooth page-enter transition. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease }}>{children}</motion.div>;
}
