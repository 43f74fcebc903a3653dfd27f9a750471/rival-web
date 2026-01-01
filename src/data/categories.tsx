import { CategoryMetadata } from "@/types/commands";
import {
  LayersIcon,
  GearIcon,
  InfoCircledIcon,
  PersonIcon,
  CameraIcon,
  LinkBreak2Icon,
  StarIcon,
} from "@radix-ui/react-icons";

import { FaLastfm } from "react-icons/fa";

export const categories: CategoryMetadata[] = [
  {
    name: "All",
    icon: <LayersIcon className="w-4 h-4" />,
  },
  {
    name: "Information",
    icon: <InfoCircledIcon className="w-4 h-4" />,
  },
  {
    name: "Config",
    icon: <GearIcon className="w-4 h-4" />,
  },
  {
    name: "Fun",
    icon: <CameraIcon className="w-4 h-4" />,
  },
  {
    name: "Moderation",
    icon: <LinkBreak2Icon className="w-4 h-4" />,
  },
  {
    name: "Miscellaneous",
    icon: <PersonIcon className="w-4 h-4" />,
  },
  {
    name: "LastFM",
    icon: <FaLastfm className="w-4 h-4" />,
  },
  {
    name: "Donor",
    icon: <StarIcon className="w-4 h-4" />,
  },
];
