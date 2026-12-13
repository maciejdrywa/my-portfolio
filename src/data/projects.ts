
import type { Dictionary } from "@/i18n/get-dictionary";

type ProjectTexts = Dictionary["projects"];

export interface Project {
    id: keyof ProjectTexts["items"];
    year: number;
    kind: keyof ProjectTexts["kinds"];
    tech: string[];
    repo?: string;
    release?: {
        type: Exclude<keyof ProjectTexts["links"], "github">;
        href: string;
    };
    image?: {
        src: string;
        width: number;
        height: number;
    };
}



export const projects: Project[] = [
    {
        id: "leetSync",
        year: 2026,
        kind: "personal",
        tech: [
            "TypeScript",
            "React",
            "Vite",
            "Tailwind CSS",
            "Chrome Extensions API",
        ],
        repo: "https://github.com/maciejdrywa/leet-sync",
        release: {
            type: "chromeWebStore",
            href: "https://chromewebstore.google.com/detail/leetsync-synchronize-leet/igkbgchbbjnejblgcjjjfapabfpbfmpa",
        },
        image: {src: "/images/projects/leetsync-thumbnail.webp", width: 1920, height: 1080 }
    },
    {
        id: "zdrofitCli",
        year: 2026,
        kind: "personal",
        tech: [
            "TypeScript",
            "Node.js",
            "React",
            "Ink",
            "Playwright",
        ],
        repo: "https://github.com/maciejdrywa/zdrofit-cli",
        release: {
            type: "npm",
            href: "https://www.npmjs.com/package/zdrofit-cli",
        },
        image: {src: "/images/projects/zdrofitcli-thumbnail.webp", width: 1920, height: 1032 }
    },
    {
        id: "breathSense",
        year: 2026,
        kind: "team",
        tech: [
            "TypeScript",
            "React Native",
            "Expo",
            "Python",
            "FastAPI",
            "PyTorch",
            "Bluetooth LE",
        ],
    },
    {
        id: "emergencyVehicleDetection",
        year: 2026,
        kind: "hackathon",
        tech: [
            "Python",
            "FastAPI",
            "YOLO",
            "OpenVINO",
            "Intel DL Streamer",
            "Docker",
        ],
        repo: "https://github.com/KN-Parametr/BestHackathon2026",
        image: {src: "/images/projects/vehicledetection-thumbnail.webp", width: 920, height: 540 }
    },
];


