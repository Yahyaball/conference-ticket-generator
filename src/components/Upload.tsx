import { useId } from "react";

interface Props {
  onFileChange?: (file: File | null) => void;
}

export const Upload = ({ onFileChange }: Props) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>Upload Avatar</label>
      <input
        aria-describedby={`${id}-error`}
        type="file"
        id={id}
        accept="image/png,image/jpeg"
      />
      <span id={`${id}-error`} role="alert"></span>
    </div>
  );
};
