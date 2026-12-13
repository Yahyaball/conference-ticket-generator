import LogoMark from "../assets/images/logo-mark.svg?react";
import Github from "../assets/images/icon-github.svg?react";
import { useRef, useState, type MouseEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface Props {
  avatar: string | null;
  date: string;
  fullName: string;
  username: string;
}

gsap.registerPlugin(useGSAP);

export const Ticket = ({ avatar, fullName, username, date }: Props) => {
  const [ticketNumber] = useState(() =>
    String(Math.floor(Math.random() * 10000) + 1).padStart(5, "0"),
  );

  const ticketRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLElement>(null);

  const rotateXTo = useRef<gsap.QuickToFunc | null>(null);
  const rotateYTo = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      const el = ticketRef.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          {
            rotationY: 85,
            rotationX: 30,
            scale: 0,
          },
          {
            scale: 1,
            rotationX: 0,
            rotationY: 0,
            duration: 1.6,
            ease: "power2.out",
            clearProps: "transform",
            onComplete: () => {
              rotateXTo.current = gsap.quickTo(el, "rotationX", {
                duration: 0.35,
                ease: "power3.out",
              });
              rotateYTo.current = gsap.quickTo(el, "rotationY", {
                duration: 0.35,
                ease: "power3.out",
              });
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ticketRef },
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    rotateYTo.current?.(normX * 15);
    rotateXTo.current?.(-normY * 15);
  };

  const handleMouseLeave = () => {
    rotateXTo.current?.(0);
    rotateYTo.current?.(0);
  };

  return (
    <section
      ref={wrapperRef}
      role="group"
      aria-label={`Conference ticket for ${fullName}`}
      style={{ perspective: 1000 }}
      className="w-fit max-[23.4375rem]:scale-[calc(tan(atan2(100vw,1px))/375)]"
    >
      <div
        ref={ticketRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="bg-ticket min-w-[clamp(21.438rem,6.111rem+65.394vw,37.5rem)] h-[clamp(10rem,2.82rem+30.636vw,17.5rem)] bg-cover bg-center bg-no-repeat py-[clamp(1rem,0.523rem+2.036vw,1.5rem)] pl-[clamp(1rem,0.523rem+2.036vw,1.5rem)] pr-[clamp(1rem,-0.193rem+5.089vw,2.25rem)] flex items-center backdrop-blur-2xl"
      >
        <div className="min-w-0 flex flex-1 flex-col justify-between h-full">
          <div className="flex gap-[clamp(0.75rem,0.273rem+2.036vw,1.25rem)]">
            <LogoMark
              aria-hidden="true"
              className="size-[clamp(1.813rem,1.156rem+2.799vw,2.5rem)] mt-[clamp(0.25rem,0.131rem+0.509vw,0.375rem)]"
            />
            <div className="flex flex-col gap-[clamp(0.5rem,0.261rem+1.018vw,0.75rem)]">
              <span className="preset-2">Coding Conf</span>
              <span
                className="preset-6-clamp text-neutral-300"
                aria-atomic="true"
              >
                {date} / Austin, TX
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            {avatar && (
              <img
                src={avatar}
                alt=""
                className="size-[clamp(2.813rem,0.725rem+8.906vw,5rem)] rounded-[0.421875rem] aspect-square object-cover"
              />
            )}
            <div className="flex flex-col gap-[clamp(0.25rem,0.011rem+1.018vw,0.5rem)] truncate">
              <span className="font-inconsolata font-medium text-[clamp(1.25rem,0.654rem+2.545vw,1.875rem)]/[110%] tracking-[-0.0625rem] truncate">
                {fullName}
              </span>
              <span
                className="preset-6-clamp md:preset-5 text-neutral-300 flex gap-0.5 items-center"
                aria-atomic="true"
              >
                <Github aria-hidden="true" />
                <span className="sr-only">GitHub</span>
                <span className="truncate">{username}</span>
              </span>
            </div>
          </div>
        </div>
        <span className="sr-only">Ticket number: {ticketNumber}</span>
        <span
          className="rotate-90 inline-block translate-x-[clamp(1rem,0.523rem+2.036vw,1.5rem)] preset-3 text-neutral-500"
          aria-hidden="true"
        >
          #{ticketNumber}
        </span>
      </div>
    </section>
  );
};
