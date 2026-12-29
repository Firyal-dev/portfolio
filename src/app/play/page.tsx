import type { Metadata } from "next";
import SpaceShooter from "@/components/space-shooter";

export const metadata: Metadata = {
  title: "Space shooter",
  alternates: { canonical: "/play" },
};

export default function PlayPage() {
  return <SpaceShooter />;
}
