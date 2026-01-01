import "@/app/globals.css";
import "@radix-ui/themes/styles.css";
import { Inter } from "next/font/google";
import { MainNav } from "@/components/nav/MainNav";
import { Theme } from "@radix-ui/themes";
import { Toaster } from "sonner";
import { GradientContainer } from "@/components/ui/gradient-container";
import { QueryProvider } from "@/providers/query-provider";
import mascot from "@/assets/mascot.png";
import { Viewport } from "next";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#D4BCD2",
  colorScheme: "dark",
};

export const metadata = {
  title: "Rival",
  metadataBase: new URL("https://rival.rest"),
  description:
    "A powerful all-in-one bot that merges functionality and design to elevate your server management experience.",
  openGraph: {
    title: "Rival",
    description:
      "A powerful all-in-one bot that merges functionality and design to elevate your server management experience.",
    url: "https://rival.rest",
    images: [
      {
        url: mascot.src,
        width: 512,
        height: 512,
        alt: "Rival logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Rival",
    description:
      "A powerful all-in-one bot that merges functionality and design to elevate your server management experience.",
    images: [mascot.src],
    themeColor: "#D4BCD2",
  },
  icons: {
    icon: mascot.src,
    shortcut: mascot.src,
    apple: mascot.src,
  },
  themeColor: "#D4BCD2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen antialiased bg-[#2b212ba8]">
        <QueryProvider>
          <Theme
            appearance="dark"
            accentColor="gray"
            grayColor="slate"
            scaling="100%"
          >
            <GradientContainer />

            <div className="relative z-10">
              <MainNav />
              {children}
            </div>
            <Toaster
              theme="dark"
              position="top-right"
              richColors
              toastOptions={{
                style: {
                  background: "rgba(17, 17, 17, 0.7)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#fff",
                },
                className: "glass-panel select-none",
              }}
            />
          </Theme>
        </QueryProvider>
      </body>
    </html>
  );
}
