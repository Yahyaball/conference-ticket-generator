import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import "./App.css";
import LogoFull from "./assets/images/logo-full.svg?react";
import SquigglyLineTop from "./assets/images/pattern-squiggly-line-top.svg?react";
import SquigglyLineBottomMobile from "./assets/images/pattern-squiggly-line-bottom-mobile-tablet.svg?react";
import SquigglyLineBottomDesktop from "./assets/images/pattern-squiggly-line-bottom-desktop.svg?react";
import { Upload } from "./components/Upload";
import { formSchema, type FormValues, type FormInput } from "./lib/formSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./components/Input";
import { Button } from "./components/Button";
import { useEffect, useMemo, useRef, useState } from "react";
import { Ticket } from "./components/Ticket";
import { useMediaQuery } from "@uidotdev/usehooks";

const App = () => {
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const { control, handleSubmit } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { avatar: null, fullName: "", email: "", username: "" },
    mode: "onTouched",
  });

  const scheduledDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    return date;
  }, []);

  const successHeading = useRef<HTMLHeadingElement | null>(null);

  const formattedDate = scheduledDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const isLargeDevice = useMediaQuery("(min-width: 64rem)");

  const onSubmit: SubmitHandler<FormValues> = (data: FormValues) => {
    setAvatarUrl(URL.createObjectURL(data.avatar));
    setSubmittedData(data);
  };

  useEffect(() => {
    if (!avatarUrl) return;
    return () => URL.revokeObjectURL(avatarUrl);
  }, [avatarUrl]);

  useEffect(() => {
    if (!submittedData) return;
    successHeading.current?.focus();
  }, [submittedData]);

  return (
    <div className="relative flex flex-col items-center min-h-dvh py-[clamp(2.063rem,1.645rem+1.781vw,2.5rem)] gap-[clamp(2.5rem,2.202rem+1.272vw,2.813rem)]">
      <SquigglyLineTop
        aria-hidden="true"
        className="absolute pointer-events-none -z-50 w-[clamp(7rem,-0.156rem+30.534vw,14.5rem)] h-auto top-[clamp(1.491rem,-2.334rem+16.321vw,5.5rem)] lg:top-9.5 lg:w-55.75 right-0"
      />
      {isLargeDevice ? (
        <SquigglyLineBottomDesktop
          aria-hidden="true"
          className="absolute pointer-events-none -z-50 bottom-0 left-0"
        />
      ) : (
        <SquigglyLineBottomMobile
          aria-hidden="true"
          className="absolute pointer-events-none -z-50 bottom-0 left-0 w-[clamp(18.813rem,13.147rem+24.173vw,24.75rem)] h-auto"
        />
      )}
      <header>
        <LogoFull
          className="w-[clamp(10.375rem,8.069rem+9.837vw,12.791rem)] h-auto"
          aria-label="Coding Conf"
          role="img"
        />
      </header>
      {submittedData ? (
        <main className="flex flex-col gap-[clamp(4.5rem,4.023rem+2.036vw,5rem)] lg:gap-[6.9375rem] w-full items-center md:-m-px lg:m-[0.5625rem] px-2">
          <div className="flex flex-col text-center gap-[clamp(1.25rem,0.534rem+3.053vw,2rem)] max-w-[clamp(21.438rem,-0.151rem+92.112vw,44.063rem)] items-center">
            <h1
              ref={successHeading}
              className="preset-1 outline-0"
              tabIndex={-1}
            >
              Congrats,{" "}
              <strong className="font-extrabold bg-gradient-1 bg-clip-text text-transparent">
                {submittedData.fullName}!
              </strong>{" "}
              Your ticket is ready.
            </h1>
            <p
              className="px-2 preset-4 text-neutral-300 max-w-[clamp(21.438rem,11.24rem+43.511vw,32.125rem)]"
              aria-atomic="true"
            >
              We've emailed your ticket to{" "}
              <span className="text-orange-500">{submittedData.email}</span> and
              will send updates in the run up to the event.
            </p>
          </div>
          {submittedData && avatarUrl && (
            <Ticket
              avatar={avatarUrl}
              fullName={submittedData.fullName}
              username={submittedData.username}
              date={formattedDate}
            />
          )}
        </main>
      ) : (
        <main className="flex flex-col gap-5 items-center px-2">
          <div className="text-center flex flex-col gap-2.5 max-w-[clamp(21.438rem,-0.151rem+92.112vw,44.063rem)] lg:w-[55.6875rem]">
            <h1 className="preset-1">
              Your Journey to Coding Conf {scheduledDate.getFullYear()} Starts
              Here!
            </h1>
            <p className="preset-4 text-neutral-300">
              Secure your spot at next year&rsquo;s biggest coding conference.
            </p>
          </div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-3 min-w-full min-[23.4375rem]:min-w-[clamp(21.438rem,10.762rem+45.547vw,32.625rem)] lg:w-57.5"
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
                  autoComplete="name"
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
                  autoComplete="email"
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
                  autoComplete="username"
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
