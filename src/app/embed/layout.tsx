import mascot from "@/assets/mascot.png";
export const metadata = {
  title: "Rival • Embed Builder",
  description:
    "Create and customize Discord embeds with our easy-to-use embed builder.",
  openGraph: {
    title: "Rival • Embed Builder",
    description:
      "Create and customize Discord embeds with our easy-to-use embed builder.",
    url: "https://rival.rest/embed",
    images: [
      {
        url: mascot.src,
        width: 512,
        height: 512,
        alt: "Rival Bot Logo",
      },
    ],
    themeColor: "#D4BCD2",
  },
  twitter: {
    card: "summary",
    title: "Rival • Embed Builder",
    description:
      "Create and customize Discord embeds with our easy-to-use embed builder.",
    images: [mascot.src],
  },
};

export default function EmbedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
