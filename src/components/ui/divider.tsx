import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DividerProps {
  children?: ReactNode;
  className?: string;
  variant?: "top" | "bottom" | "both";
}

export function Divider({
  children,
  className,
  variant = "both",
}: DividerProps) {
  const gradientId = `divider-${Math.random().toString(36).slice(2, 7)}`;

  const dashOffsets = [
    Math.random() * 10,
    Math.random() * 10,
    Math.random() * 10,
    Math.random() * 10,
    Math.random() * 10,
  ];

  return (
    <div className={cn("relative", className)}>
      {(variant === "top" || variant === "both") && (
        <div
          className={`absolute -top-[160px] left-1/2 -translate-x-1/2 xl:left-0 xl:translate-x-0 pointer-events-none z-0 overflow-hidden ${gradientId}`}
        >
          <svg
            viewBox="0 0 1510 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[1510px] 2xl:w-screen h-[160px] 2xl:h-full"
          >
            <path
              d="M-23 35.2C794.5 180.8 774 -15.6 1509.5 35.2"
              stroke={`url(#${gradientId}_top_1)`}
              strokeOpacity="0.4"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeDashoffset={dashOffsets[0]}
            />
            <path
              d="M-23 42.8C794.5 188.4 774 -8 1509.5 42.8"
              stroke={`url(#${gradientId}_top_2)`}
              strokeOpacity="0.3"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeDashoffset={dashOffsets[1]}
            />
            <path
              d="M-23 50.4C794.5 196 774 -0.4 1509.5 50.4"
              stroke={`url(#${gradientId}_top_3)`}
              strokeOpacity="0.25"
              strokeWidth="1.5"
              strokeDasharray="5 2"
              strokeDashoffset={dashOffsets[2]}
            />
            <path
              d="M-23 58C794.5 203.6 774 7.2 1509.5 58"
              stroke={`url(#${gradientId}_top_4)`}
              strokeOpacity="0.2"
              strokeWidth="1.5"
              strokeDasharray="2 2"
              strokeDashoffset={dashOffsets[3]}
            />
            <path
              d="M-23 65.6C794.5 211.2 774 14.8 1509.5 65.6"
              stroke={`url(#${gradientId}_top_5)`}
              strokeOpacity="0.15"
              strokeWidth="1.5"
              strokeDasharray="6 3"
              strokeDashoffset={dashOffsets[4]}
            />
            <defs>
              <linearGradient
                id={`${gradientId}_top_1`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#2D2424" />
                <stop offset="50%" stopColor="#D4BCD2" />
                <stop offset="100%" stopColor="#2D2424" />
              </linearGradient>
              <linearGradient
                id={`${gradientId}_top_2`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0.2%" stopColor="#2D2424" />
                <stop offset="50%" stopColor="#8A7288" />
                <stop offset="80%" stopColor="#2D2424" />
              </linearGradient>
              <linearGradient
                id={`${gradientId}_top_3`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="25%" stopColor="#1b1919" />
                <stop offset="50%" stopColor="#D4BCD2" />
                <stop offset="75%" stopColor="#1b1919" />
              </linearGradient>
              <linearGradient
                id={`${gradientId}_top_4`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="30%" stopColor="#2D2424" />
                <stop offset="50%" stopColor="#8A7288" />
                <stop offset="70%" stopColor="#2D2424" />
              </linearGradient>
              <linearGradient
                id={`${gradientId}_top_5`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="35%" stopColor="#1b1919" />
                <stop offset="50%" stopColor="#D4BCD2" />
                <stop offset="65%" stopColor="#1b1919" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}

      <div className="relative z-10">{children}</div>

      {(variant === "bottom" || variant === "both") && (
        <div className="absolute -bottom-[160px] left-1/2 -translate-x-1/2 xl:left-0 xl:translate-x-0 rotate-180 pointer-events-none z-0 overflow-hidden">
          <svg
            viewBox="0 0 1510 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[1510px] 2xl:w-screen h-[160px] 2xl:h-full"
          >
            <path
              d="M-23 35.2C794.5 180.8 774 -15.6 1509.5 35.2"
              stroke={`url(#${gradientId}_bottom_1)`}
              strokeOpacity="0.4"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeDashoffset={dashOffsets[0]}
            />
            <path
              d="M-23 42.8C794.5 188.4 774 -8 1509.5 42.8"
              stroke={`url(#${gradientId}_bottom_2)`}
              strokeOpacity="0.3"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeDashoffset={dashOffsets[1]}
            />
            <path
              d="M-23 50.4C794.5 196 774 -0.4 1509.5 50.4"
              stroke={`url(#${gradientId}_bottom_3)`}
              strokeOpacity="0.25"
              strokeWidth="1.5"
              strokeDasharray="5 2"
              strokeDashoffset={dashOffsets[2]}
            />
            <path
              d="M-23 58C794.5 203.6 774 7.2 1509.5 58"
              stroke={`url(#${gradientId}_bottom_4)`}
              strokeOpacity="0.2"
              strokeWidth="1.5"
              strokeDasharray="2 2"
              strokeDashoffset={dashOffsets[3]}
            />
            <path
              d="M-23 65.6C794.5 211.2 774 14.8 1509.5 65.6"
              stroke={`url(#${gradientId}_bottom_5)`}
              strokeOpacity="0.15"
              strokeWidth="1.5"
              strokeDasharray="6 3"
              strokeDashoffset={dashOffsets[4]}
            />
            <defs>
              <linearGradient
                id={`${gradientId}_bottom_1`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#2D2424" />
                <stop offset="50%" stopColor="#D4BCD2" />
                <stop offset="100%" stopColor="#2D2424" />
              </linearGradient>
              <linearGradient
                id={`${gradientId}_bottom_2`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="20%" stopColor="#2D2424" />
                <stop offset="50%" stopColor="#8A7288" />
                <stop offset="80%" stopColor="#2D2424" />
              </linearGradient>
              <linearGradient
                id={`${gradientId}_bottom_3`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="25%" stopColor="#1b1919" />
                <stop offset="50%" stopColor="#D4BCD2" />
                <stop offset="75%" stopColor="#1b1919" />
              </linearGradient>
              <linearGradient
                id={`${gradientId}_bottom_4`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="30%" stopColor="#2D2424" />
                <stop offset="50%" stopColor="#8A7288" />
                <stop offset="70%" stopColor="#2D2424" />
              </linearGradient>
              <linearGradient
                id={`${gradientId}_bottom_5`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="35%" stopColor="#1b1919" />
                <stop offset="50%" stopColor="#D4BCD2" />
                <stop offset="65%" stopColor="#1b1919" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}
    </div>
  );
}
