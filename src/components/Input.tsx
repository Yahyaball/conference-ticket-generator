import Info from "../assets/images/icon-info.svg?react";
import { useId } from "react";

interface Props {
  label?: string;
  error?: string;
  hint?: string;
  type?: "text" | "email";
  placeholder?: string;
}

export const Input = ({
  label,
  error,
  hint,
  type = "text",
  placeholder,
}: Props) => {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="preset-5">
        {label}
      </label>
      <input
        aria-invalid={Boolean(error)}
        type={type}
        id={id}
        placeholder={placeholder}
        className="h-6.75 px-2 bg-white/8 rounded-xl ring-1 ring-inset ring-neutral-500 backdrop-blur-[0.3125rem] preset-6 text-neutral-0 placeholder-neutral-300"
      />
      <div>
        <Info aria-hidden="true" />
        <p id={`${id}-hint`} className={error ? "sr-only" : ""}>
          {hint}
        </p>
        <span
          id={`${id}-error`}
          role="alert"
          className={error ? "" : "sr-only"}
        >
          {error}
        </span>
      </div>
    </div>
  );
};
