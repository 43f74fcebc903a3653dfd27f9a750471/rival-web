import {
  Button,
  Container,
  Flex,
  Heading,
  Section,
  Text,
  Box,
} from "@radix-ui/themes";
import { Component2Icon, ChevronDownIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import Image from "next/image";
import { Footer } from "@/components/ui/footer";
import { FeaturesGrid } from "@/components/ui/features-grid";
import { StatsCounter } from "@/components/ui/stats-counter";
import { FeaturedCommunities } from "@/components/ui/featured-communities";
import { Divider } from "@/components/ui/divider";
import { StatusResponse, GuildsResponse } from "@/types/api";
import { blockedWords } from "@/types/blocklist";
import { Highlighter } from "@/components/ui/highlight";
import rival from "@/assets/rival.png";
import { Particles } from "@/components/ui/particle";

async function getStats() {
  const res = await fetch("https://api.rival.rest/status", {
    next: { revalidate: 60 },
  });
  const data: StatusResponse = await res.json();

  const formatter = new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  return {
    users: formatter.format(data.users).replace(".0", "").toLowerCase(),
    guilds: formatter.format(data.guilds).replace(".0", "").toLowerCase(),
  };
}

async function getGuilds(): Promise<GuildsResponse> {
  const res = await fetch("https://api.rival.rest/bot/guilds?limit=100", {
    next: { revalidate: 3600 },
  });
  const guilds = await res.json();

  const filtered = guilds.filter(
    (guild: {
      name: string;
      icon_url: string | null;
      id: string;
      member_count: number;
    }) => {
      const name = guild.name.toLowerCase();
      const hasBlockedWord = blockedWords.some((word) => name.includes(word));
      const hasDefaultAvatar =
        !guild.icon_url || guild.icon_url.includes("embed/avatars");

      return !hasBlockedWord && !hasDefaultAvatar;
    }
  );

  return filtered
    .sort((a: any, b: any) => b.member_count - a.member_count)
    .sort(() => Math.random() - 0.5);
}

export default async function Home() {
  const [{ users, guilds }, guildsData] = await Promise.all([
    getStats(),
    getGuilds(),
  ]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <main className="relative">
        <Section className="min-h-screen flex items-center justify-center relative py-16 sm:py-0">
          <div className="absolute inset-0 z-0">
            <Particles
              className="w-full h-full opacity-30"
              quantity={135}
              size={1}
              color="#D4BCD2"
              vx={0.02}
              vy={-0.01}
            />
          </div>

          <Container className="w-full relative z-10">
            <Flex
              direction="column"
              align="center"
              gap="4"
              className="max-w-[600px] w-full mx-auto px-4 sm:px-0"
            >
              <div className="text-center space-y-1 w-full">
                <div className="w-[96px] h-[96px] rounded-full overflow-hidden mx-auto">
                  <Image
                    src={rival.src}
                    alt="Rival avatar"
                    width={96}
                    height={96}
                    className="object-cover scale-[1.05]"
                  />
                </div>
                <Heading
                  size={{ initial: "7", sm: "8" }}
                  className="text-gradient leading-[1.1] tracking-tight font-bold"
                >
                  Rival
                </Heading>
                <Text
                  size="4"
                  className="text-gradient *:text-muted-foreground/80"
                >
                  A powerful Discord bot for your community
                </Text>
                <StatsCounter users={users} guilds={guilds} />
              </div>
              <Flex gap="4" wrap="wrap" justify="center" className="w-full">
                <Button
                  size={{ initial: "3", sm: "4" }}
                  style={{
                    backgroundColor: "#D4BCD2",
                    color: "#1b1919",
                    border: "none",
                  }}
                  asChild
                >
                  <Link
                    href="/invite"
                    className="flex items-center gap-2"
                    prefetch={false}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.75.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.2 1.07 1.75.03.02.06.03.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z"
                        fill="currentColor"
                      />
                    </svg>
                    Add to Discord
                  </Link>
                </Button>
                <Button
                  size={{ initial: "3", sm: "4" }}
                  style={{
                    backgroundColor: "rgba(212, 188, 210, 0.1)",
                    color: "#D4BCD2",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(212, 188, 210, 0.3)",
                  }}
                  asChild
                >
                  <Link href="/commands" className="flex items-center gap-2">
                    <Component2Icon width="20" height="20" />
                    View Commands
                  </Link>
                </Button>
              </Flex>
            </Flex>
          </Container>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
            <Box className="animate-bounce">
              <ChevronDownIcon
                width="24"
                height="24"
                className="text-muted-foreground"
              />
            </Box>
          </div>
        </Section>

        <div className="relative pt-32 pb-24">
          <Divider>
            <Section size="3">
              <Container className="px-4 sm:px-6">
                <FeaturesGrid />
              </Container>
            </Section>
          </Divider>
        </div>

        <div className="relative pt-24 pb-24">
          <Divider variant="bottom">
            <Section size="3">
              <Container>
                <Flex
                  direction="column"
                  align="center"
                  gap="6"
                  className="max-w-[800px] mx-auto px-4 sm:px-6 text-center"
                >
                  <div className="space-y-3">
                    <Heading size="8" className="text-gradient mb-2">
                      Featured Communities
                    </Heading>
                    <Text size="4" className="text-muted-foreground/80">
                      Join these thriving communities powered by Rival
                    </Text>
                  </div>
                  <div className="w-full">
                    <FeaturedCommunities guilds={guildsData} />
                  </div>
                </Flex>
              </Container>
            </Section>
          </Divider>
        </div>

        <Section size="3" className="pt-24">
          <Container>
            <Flex
              direction="column"
              align="center"
              gap="6"
              className="max-w-[600px] mx-auto px-4 sm:px-6 text-center"
            >
              <Heading size="8" className="text-gradient">
                Ready to get started?
              </Heading>
              <Text as="p" size="4" color="gray">
                Join thousands of communities already using Rival to manage and
                enhance their Discord servers.
              </Text>
              <Button
                size={{ initial: "3", sm: "4" }}
                style={{
                  backgroundColor: "#D4BCD2",
                  color: "#1b1919",
                  border: "none",
                }}
                asChild
              >
                <Link href="/invite" className="flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.75.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.2 1.07 1.75.03.02.06.03.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z"
                      fill="currentColor"
                    />
                  </svg>
                  Add to Discord
                </Link>
              </Button>
            </Flex>
          </Container>
        </Section>
        <Footer />
      </main>
    </div>
  );
}
