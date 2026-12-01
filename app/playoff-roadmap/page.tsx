import type { Metadata } from "next";
import { PlayoffRoadmap } from "@/components/playoff-roadmap";

export const metadata: Metadata = { title: "Playoff Roadmap", description: "Build an interactive Chestnut Farms A League playoff scenario for Weeks 13 and 14." };

export default function PlayoffRoadmapPage() { return <PlayoffRoadmap/>; }
