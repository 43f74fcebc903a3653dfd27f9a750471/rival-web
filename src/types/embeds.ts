// todo: zod scheam , but im lazy i think

export interface EmbedAuthor {
  name?: string;
  icon_url?: string;
  url?: string;
}

export interface EmbedFooter {
  text?: string;
  icon_url?: string;
}

export interface EmbedField {
  name: string;
  value: string;
  inline: boolean;
}

export interface EmbedButton {
  label?: string;
  url?: string;
  style?: "red" | "green" | "gray" | "blue";
  emoji?: string;
  disabled?: boolean;
}

export interface EmbedForm {
  content?: string;
  color: string;
  author?: EmbedAuthor;
  title?: string;
  url?: string;
  description?: string;
  thumbnail?: string;
  image?: string;
  footer?: EmbedFooter;
  fields: EmbedField[];
  buttons: EmbedButton[];
}

export const EMBED_LIMITS = {
  CONTENT_MAX_LENGTH: 2000,
  TITLE_MAX_LENGTH: 256,
  DESCRIPTION_MAX_LENGTH: 4096,
  AUTHOR_NAME_MAX_LENGTH: 256,
  FOOTER_TEXT_MAX_LENGTH: 2048,
  FIELD_NAME_MAX_LENGTH: 256,
  FIELD_VALUE_MAX_LENGTH: 1024,
  BUTTON_LABEL_MAX_LENGTH: 80,
  MAX_FIELDS: 25,
  MAX_BUTTONS: 5,
} as const;

export const DISCORD_VARIABLES = {
  "{user}": "Rival",
  "{user.mention}": "@Rival",
  "{member.mention}": "@Rival",
  "{user.name}": "Rival",
  "{user.id}": "1132607680163352627",
  "{member.id}": "1132607680163352627",
  "{member.name}": "Rival",
  "{user.avatar}":
    "https://cdn.discordapp.com/avatars/427856906399154196/a_d4b8d0d355555555.png",
  "{member.avatar}":
    "https://cdn.discordapp.com/avatars/427856906399154196/a_d4b8d0d355555555.png",
  "{user.joined_at}": "March 15, 2024",
  "{member.joined_at}": "March 15, 2024",
  "{user.created_at}": "March 10, 2023",
  "{member.created_at}": "March 10, 2023",
  "{guild.name}": "Rival Bot",
  "{guild.count}": "15234",
  "{guild.count.format}": "15,234",
  "{guild.id}": "987654321098765432",
  "{guild.created_at}": "January 1, 2023",
  "{guild.boost_count}": "42",
  "{guild.booster_count}": "38",
  "{guild.boost_count.format}": "42",
  "{guild.booster_count.format}": "38",
  "{guild.boost_tier}": "3",
  "{guild.vanity}": "rivalbot",
  "{invisible}": "",
  "{botcolor}": "#D4BCD2",
  "{guild.icon}":
    "https://cdn.discordapp.com/icons/987654321098765432/a_1234567890.png",
} as const;

export const MARKDOWN_EXAMPLE = `You can use Discord markdown:
**Bold** or __Bold__
*Italic* or _Italic_
***Bold Italic*** or **_Bold Italic_**
__*Bold Italic*__ or **_Bold Italic_**
~~Strikethrough~~
\`Code\`
\`\`\`
Code block
Multiple lines
\`\`\`
> Quote
>>> Multi-line quote
||Spoiler||
# Header 1
## Header 2`;

export type TabValue = "general" | "author" | "fields" | "buttons" | "footer";

export interface EmbedBuilderState {
  form: EmbedForm;
  activeTab: TabValue;
  showMarkdownGuide: boolean;
  showVariablesGuide: boolean;
  showImportDialog: boolean;
  importText: string;
}
