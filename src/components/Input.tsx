import Info from "../assets/images/icon-info.svg?react";
import { useId } from "react";

interface Props {
  value: string | null;
  onChange: (file: string | null) => void;
  onBlur: () => void;
  label?: string;
  error?: string;
  hint?: string;
  type?: "text" | "email";
  placeholder?: string;
  autoComplete?: "name" | "email" | "username";
}

export const Input = ({
  value,
  onChange,
  onBlur,
  label,
  error,
  hint,
  type = "text",
  placeholder,
  autoComplete = "name",
}: Props) => {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="preset-5">
        {label}
      </label>
      <input
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={`${id}-error ${id}-hint`}
        type={type}
        id={id}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="h-6.75 px-2 bg-white/8 rounded-xl ring-1 ring-inset ring-neutral-500 backdrop-blur-[0.3125rem] preset-6 text-neutral-0 placeholder-neutral-300 outline-0 hover:bg-white/20 focus-visible:shadow-[0_0_0_3px_#000000,0_0_0_5px_var(--color-neutral-500)] transition-colors aria-invalid:ring-orange-500"
      />
      <div
        className={`flex gap-1 preset-7 items-center ${error ? "text-orange-500" : "text-neutral-300"} ${hint || error ? "" : "sr-only"}`}
      >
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
