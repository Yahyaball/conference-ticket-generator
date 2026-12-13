import type { ReactNode } from "react";

interface Props {
  children?: ReactNode | ReactNode[];
}

export const Button = ({ children }: Props) => {
  return (
    <button
      type="submit"
      className="cursor-pointer px-3 py-2 bg-orange-500 rounded-xl text-neutral-900 preset-5-extrabold outline-0 hover:bg-orange-700 hover:shadow-[0_4px_0_var(--color-orange-500)] focus-visible:shadow-[0_0_0_3px_#000000,0_0_0_4px_#ffffff]"
    >
      {children}
    </button>
  );
};
