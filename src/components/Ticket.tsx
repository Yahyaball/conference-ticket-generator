import LogoMark from "../assets/images/logo-mark.svg?react";
import Github from "../assets/images/icon-github.svg?react";

interface Props {
  avatar: string | null;
  fullName: string;
  username: string;
}

const randomNum = Math.floor(Math.random() * 10000) + 1;
const fiveDigits = String(randomNum).padStart(5, "0");

export const Ticket = ({ avatar, fullName, username }: Props) => {
  return (
    <div className="bg-ticket w-[21.4375rem] h-20 bg-cover bg-no-repeat p-2 flex items-center">
      <div className="min-w-0 flex flex-1 flex-col justify-between h-full">
        <div className="flex gap-1.5">
          <LogoMark aria-hidden="true" className="size-[1.8125rem] mt-0.5" />
          <div className="flex flex-col gap-1">
            <span className="preset-2">Coding Conf</span>
            <span className="preset-6-clamp text-neutral-300">
              Jan 31, 2025 / Austin, TX
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 truncate">
          {avatar && (
            <img
              src={avatar}
              alt=""
              className="size-[2.8125rem] rounded-[0.421875rem] aspect-square object-cover"
            />
          )}
          <div className="flex flex-col gap-0.5 truncate">
            <span className="font-inconsolata font-medium text-xl/[110%] tracking-[-0.0625rem] truncate">
              {fullName}
            </span>
            <span className="preset-6-clamp text-neutral-300 flex gap-0.5 items-center">
              <Github aria-label="GitHub" />
              <span className="truncate">{username}</span>
            </span>
          </div>
        </div>
      </div>
      <span className="rotate-90 inline-block translate-x-2 preset-3 text-neutral-500">
        #{fiveDigits}
      </span>
    </div>
  );
};
