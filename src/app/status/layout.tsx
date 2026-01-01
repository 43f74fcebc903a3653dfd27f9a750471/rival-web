import mascot from "@/assets/mascot.png";

export const metadata = {
  title: "Rival • Status",
  description: "Check the current status and uptime of Rival Bot.",
  openGraph: {
    title: "Rival • Status",
    description: "Check the current status and uptime of Rival Bot.",
    url: "https://rival.rest/status",
    images: [
      {
        url: mascot.src,
        width: 512,
        height: 512,
        alt: "Rival Bot Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Rival • Status",
    description: "Check the current status and uptime of Rival Bot.",
    images: [mascot.src],
  },
  themeColor: "#D4BCD2",
};

export default function StatusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
