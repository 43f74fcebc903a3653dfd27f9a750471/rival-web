import {
  SpeakerLoudIcon,
  LockClosedIcon,
  HeartIcon,
  GearIcon,
  CheckIcon,
  CrossCircledIcon,
  PersonIcon,
  PlayIcon,
} from "@radix-ui/react-icons";
import { modCommands } from "./types/commands";
import { lastFmStats } from "./types/lastfm";
import { voiceSettings, configOptions } from "./types/settings";

export const features = [
  {
    name: "Moderation",
    description:
      "Keep your server safe with powerful moderation tools and detailed logs.",
    Icon: LockClosedIcon,
    href: "/commands",
    cta: "View Commands",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-6 px-4 [mask-image:linear-gradient(to_top,transparent_20%,#000_80%)]">
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg border border-[#D4BCD2]/15 bg-gradient-to-r from-[#D4BCD2]/[0.03] to-transparent">
              <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center">
                <CrossCircledIcon className="w-4 h-4 text-red-400" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-[#D4BCD2]/90">
                  Security Alert
                </div>
                <div className="text-xs text-muted-foreground/70">
                  User flagged for spam
                </div>
              </div>
              <div className="text-xs text-muted-foreground/60">2m ago</div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg border border-[#D4BCD2]/15 bg-gradient-to-r from-[#D4BCD2]/[0.03] to-transparent">
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckIcon className="w-4 h-4 text-green-400" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-[#D4BCD2]/90">
                  Action Completed
                </div>
                <div className="text-xs text-muted-foreground/70">
                  50 messages cleared
                </div>
              </div>
              <div className="text-xs text-muted-foreground/60">5m ago</div>
            </div>

            <div className="mt-4 p-3 rounded-lg border border-[#D4BCD2]/10 bg-[#D4BCD2]/[0.02]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-muted-foreground/80">
                  Active Moderators
                </span>
                <span className="text-xs text-[#D4BCD2]/80">3 online</span>
              </div>
              <div className="flex -space-x-2">
                {[1, 2, 3].map((_, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full bg-[#D4BCD2]/20 border-2 border-background flex items-center justify-center"
                  >
                    <PersonIcon className="w-3 h-3 text-[#D4BCD2]/70" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "LastFM Integration",
    description:
      "Track and share your music listening stats with your community.",
    Icon: HeartIcon,
    href: "/commands",
    cta: "View Commands",
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-6 px-4 [mask-image:linear-gradient(to_top,transparent_20%,#000_80%)]">
          <div className="space-y-3">
            <div className="p-3 rounded-lg border border-[#D4BCD2]/15 bg-gradient-to-br from-[#D4BCD2]/[0.05] to-transparent">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4BCD2]/20 to-[#D4BCD2]/5 flex items-center justify-center">
                  <PlayIcon className="w-5 h-5 text-[#D4BCD2]/80" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-[#D4BCD2]/90 truncate">
                    Now Playing
                  </div>
                  <div className="text-xs text-muted-foreground/70">
                    Community Stats
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {lastFmStats.slice(0, 2).map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-[#D4BCD2]/10 flex items-center justify-center text-xs text-[#D4BCD2]/70">
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-[#D4BCD2]/80 truncate">
                        {stat.artist}
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground/60">
                      {stat.plays.split(" ")[0]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded border border-[#D4BCD2]/10 bg-[#D4BCD2]/[0.02] text-center">
                <div className="text-lg font-bold text-[#D4BCD2]/90">24.7K</div>
                <div className="text-xs text-muted-foreground/70">
                  Total Scrobbles
                </div>
              </div>
              <div className="p-2 rounded border border-[#D4BCD2]/10 bg-[#D4BCD2]/[0.02] text-center">
                <div className="text-lg font-bold text-[#D4BCD2]/90">847</div>
                <div className="text-xs text-muted-foreground/70">Artists</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "VoiceMaster",
    description: "Create and manage dynamic voice channels with full control.",
    Icon: SpeakerLoudIcon,
    href: "/commands",
    cta: "View Commands",
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-6 inset-x-0 px-4 [mask-image:linear-gradient(to_top,transparent_20%,#000_80%)]">
          <div className="space-y-3">
            <div className="p-4 rounded-lg border border-[#D4BCD2]/15 bg-gradient-to-br from-[#D4BCD2]/[0.05] to-transparent">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <span className="text-sm font-medium text-[#D4BCD2]/90">
                    Channel Active
                  </span>
                </div>
                <SpeakerLoudIcon className="w-4 h-4 text-[#D4BCD2]/70" />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground/80">
                    Connected Users
                  </span>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-[#D4BCD2]/60"></div>
                    <span className="text-xs text-[#D4BCD2]/80">3/4</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground/80">
                    Audio Quality
                  </span>
                  <span className="text-xs text-[#D4BCD2]/80">256kbps</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground/80">
                    Region
                  </span>
                  <span className="text-xs text-[#D4BCD2]/80">US East</span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-lg border border-[#D4BCD2]/10 bg-[#D4BCD2]/[0.02]">
              <div className="text-xs font-medium text-muted-foreground/80 mb-2">
                Quick Actions
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button className="p-2 rounded text-xs bg-[#D4BCD2]/10 text-[#D4BCD2]/80 border border-[#D4BCD2]/20">
                  Lock
                </button>
                <button className="p-2 rounded text-xs bg-[#D4BCD2]/10 text-[#D4BCD2]/80 border border-[#D4BCD2]/20">
                  Invite
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "Configuration",
    description: "Customize the bot to perfectly fit your server's needs.",
    Icon: GearIcon,
    href: "/commands",
    cta: "View Commands",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-6 inset-x-0 px-4 [mask-image:linear-gradient(to_top,transparent_20%,#000_80%)]">
          <div className="space-y-3">
            <div className="p-3 rounded-lg border border-[#D4BCD2]/15 bg-gradient-to-br from-[#D4BCD2]/[0.05] to-transparent">
              <div className="flex items-center gap-2 mb-3">
                <GearIcon className="w-4 h-4 text-[#D4BCD2]/70" />
                <span className="text-sm font-medium text-[#D4BCD2]/90">
                  Server Configuration
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground/70">
                      Prefix
                    </span>
                    <code className="text-xs text-[#D4BCD2]/80 bg-[#D4BCD2]/10 px-1 rounded">
                      ,
                    </code>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground/70">
                      Auto Role
                    </span>
                    <span className="text-xs text-[#D4BCD2]/80">@Member</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground/70">
                      Logs
                    </span>
                    <span className="text-xs text-[#D4BCD2]/80">#mod-logs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground/70">
                      Welcome
                    </span>
                    <span className="text-xs text-[#D4BCD2]/80">#welcome</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 rounded border border-[#D4BCD2]/10 bg-[#D4BCD2]/[0.02] text-center">
                <div className="text-sm font-bold text-[#D4BCD2]/90">47</div>
                <div className="text-xs text-muted-foreground/70">Commands</div>
              </div>
              <div className="p-2 rounded border border-[#D4BCD2]/10 bg-[#D4BCD2]/[0.02] text-center">
                <div className="text-sm font-bold text-[#D4BCD2]/90">12</div>
                <div className="text-xs text-muted-foreground/70">Modules</div>
              </div>
              <div className="p-2 rounded border border-[#D4BCD2]/10 bg-[#D4BCD2]/[0.02] text-center">
                <div className="text-sm font-bold text-[#D4BCD2]/90">99.9%</div>
                <div className="text-xs text-muted-foreground/70">Uptime</div>
              </div>
            </div>

            <div className="p-2 rounded border border-[#D4BCD2]/10 bg-[#D4BCD2]/[0.02]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground/70">Status</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <span className="text-xs text-[#D4BCD2]/80">
                    All Systems Operational
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
];
