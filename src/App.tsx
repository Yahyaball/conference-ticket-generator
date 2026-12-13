import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import "./App.css";
import LogoFull from "./assets/images/logo-full.svg?react";
import SquigglyLineTop from "./assets/images/pattern-squiggly-line-top.svg?react";
import SquigglyLineBottomMobile from "./assets/images/pattern-squiggly-line-bottom-mobile-tablet.svg?react";
import { Upload } from "./components/Upload";
import { formSchema, type FormValues, type FormInput } from "./lib/formSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./components/Input";
import { Button } from "./components/Button";
import { useEffect, useMemo, useState } from "react";
import { Ticket } from "./components/Ticket";

const App = () => {
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const { control, handleSubmit } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { avatar: null, fullName: "", email: "", username: "" },
    mode: "onTouched",
  });

  const avatarUrl = useMemo(
    () => (submittedData ? URL.createObjectURL(submittedData.avatar) : null),
    [submittedData],
  );

  const onSubmit: SubmitHandler<FormValues> = (data: FormValues) => {
    setSubmittedData(data);
    console.log(data);
  };

  useEffect(() => {
    if (!avatarUrl) return;
    return () => URL.revokeObjectURL(avatarUrl);
  }, [avatarUrl]);

  return (
    <div className="relative flex flex-col items-center py-4 gap-5 px-2">
      <SquigglyLineTop
        aria-hidden="true"
        className="absolute pointer-events-none -z-50 w-14 h-[52.23px] top-[23.86px] right-0"
      />
      <SquigglyLineBottomMobile
        aria-hidden="true"
        className="absolute top-0 w-[301px] h[209.91px]"
      />
      <header>
        <LogoFull className="w-20.75" aria-label="Coding Conf" />
      </header>
      {submittedData ? (
        <main className="flex flex-col gap-9">
          <div className="flex flex-col text-center gap-2.5">
            <h1 className="preset-1">
              Congrats,{" "}
              <strong className="bg-gradient-1 bg-clip-text text-transparent">
                {submittedData.fullName}!
              </strong>{" "}
              Your ticket is ready.
            </h1>
            <p className="preset-4 text-neutral-300">
              We've emailed your ticket to{" "}
              <em className="not-italic text-orange-500">
                {submittedData.email}
              </em>{" "}
              and will send updates in the run up to the event.
            </p>
          </div>
          {submittedData && avatarUrl && (
            <Ticket
              avatar={avatarUrl}
              fullName={submittedData.fullName}
              username={submittedData.username}
            />
          )}
        </main>
      ) : (
        <main className="flex flex-col gap-5">
          <div className="text-center flex flex-col gap-2.5">
            <h1 className="preset-1">
              Your Journey to Coding Conf 2027 Starts Here!
            </h1>
            <p className="preset-4 text-neutral-300">
              Secure your spot at next year&rsquo;s biggest coding conference.
            </p>
          </div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-3"
          >
            <Controller
              name="avatar"
              control={control}
              render={({ field, fieldState }) => (
                <Upload
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                />
              )}
            />
            <Controller
              name="fullName"
              control={control}
              render={({ field, fieldState }) => (
                <Input
                  label="Full name"
                  type="text"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                />
              )}
            />
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Input
                  label="Email Address"
                  type="email"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                  placeholder="example@email.com"
                />
              )}
            />
            <Controller
              name="username"
              control={control}
              render={({ field, fieldState }) => (
                <Input
                  label="GitHub Username"
                  type="text"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                  placeholder="@yourusername"
                />
              )}
            />
            <Button>Generate My Ticket</Button>
          </form>
        </main>
      )}
    </div>
  );
};

export default App;
