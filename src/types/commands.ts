export interface CommandParameter {
  name: string;
  required: boolean;
}

export interface Command {
  name: string;
  description: string;
  aliases: string[];
  usage: string;
  parameters: CommandParameter[];
  cog: string;
  permissions: Record<string, boolean>[];
  donor: boolean;
}

export type CommandCategory =
  | "All"
  | "Config"
  | "Information"
  | "Fun"
  | "Moderation"
  | "Miscellaneous"
  | "LastFM"
  | "Donor";

export type CategoryMetadata = {
  name: CommandCategory;
  icon: React.ReactNode;
  commandCount?: number;
};
