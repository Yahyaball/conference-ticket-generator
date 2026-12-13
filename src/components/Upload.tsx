import UploadIcon from "../assets/images/icon-upload.svg?react";
import Info from "../assets/images/icon-info.svg?react";
import {
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from "react";

interface Props {
  value: File | null;
  onChange: (file: File | null) => void;
  onBlur: () => void;
  error?: string | null;
}

export const Upload = ({ value, onChange, onBlur, error }: Props) => {
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const dragDepth = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);

  function commitFile(file: File | null) {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(file ? URL.createObjectURL(file) : null);
    onChange(file);
    onBlur();
  }

  const id = useId();

  const showPreview = Boolean(preview && value && !error);

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    event.target.value = "";
    commitFile(file);
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
  }

  function handleDragEnter(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragDepth.current += 1;
    setDragging(true);
  }

  function handleDragLeave() {
    dragDepth.current -= 1;
    if (dragDepth.current <= 0) {
      dragDepth.current = 0;
      setDragging(false);
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    commitFile(event.dataTransfer.files?.[0] ?? null);
  }

  function handleRemove() {
    if (inputRef.current) inputRef.current.value = "";
    commitFile(null);
    inputRef.current?.focus();
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="preset-5">
        Upload Avatar
      </label>
      <div
        onClick={!showPreview ? () => inputRef.current?.click() : undefined}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`px-2 py-1.5 rounded-xl backdrop-blur-[0.3125rem] border border-dashed border-neutral-500 preset-6 text-neutral-300 min-h-15.75 flex flex-col gap-2 items-center justify-center transition-colors group ${dragging ? "bg-white/20" : showPreview ? "bg-white/8" : "cursor-pointer bg-white/8 hover:bg-white/20 focus-within:shadow-[0_0_0_3px_#000000,0_0_0_5px_var(--color-neutral-500)]"}`}
      >
        {showPreview ? (
          <img
            src={preview ?? undefined}
            alt="Your avatar preview"
            className="size-6.25 aspect-square object-cover rounded-xl outline-1 -outline-offset-1 outline-neutral-500 shadow-[0_2px_4px_-2px_#040128]"
          />
        ) : (
          <div
            className={`size-6.25 flex items-center justify-center bg-white/10 rounded-xl ring-1 ring-inset shadow-[0_2px_4px_-2px_#040128] transition-shadow ${dragging ? "ring-neutral-500" : "ring-neutral-700 group-hover:ring-neutral-500"}`}
          >
            <UploadIcon aria-hidden="true" />
          </div>
        )}
        {showPreview ? (
          <div className="flex gap-1">
            <button
              type="button"
              className="cursor-pointer px-1 py-0.5 bg-white/10 hover:bg-white/20 rounded-sm preset-7 underline transition-colors outline-0 focus-visible:shadow-[0_0_0_3px_#000000,0_0_0_5px_var(--color-neutral-500)]"
              onClick={handleRemove}
            >
              Remove image
            </button>
            <button
              type="button"
              className="cursor-pointer px-1 py-0.5 bg-white/10 hover:bg-white/20 rounded-sm preset-7 transition-colors outline-0 text-neutral-0 focus-visible:shadow-[0_0_0_3px_#000000,0_0_0_5px_var(--color-neutral-500)]"
              onClick={() => inputRef.current?.click()}
            >
              Change image
            </button>
          </div>
        ) : (
          <span>Drag and drop or click to upload</span>
        )}
        <input
          ref={inputRef}
          tabIndex={preview ? -1 : undefined}
          type="file"
          id={id}
          accept="image/png,image/jpeg"
          className="sr-only"
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-error ${id}-hint`}
          onChange={handleInputChange}
        />
      </div>
      <div
        className={`flex gap-1 preset-7 items-center ${error ? "text-orange-500" : "text-neutral-300"}`}
      >
        <Info aria-hidden="true" />
        <p id={`${id}-hint`} className={error ? "sr-only" : ""}>
          {error ? "" : "Upload your photo (JPG or PNG, max size: 5MB)."}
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
