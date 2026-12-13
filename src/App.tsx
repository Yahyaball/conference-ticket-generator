import { Controller, useForm } from "react-hook-form";
import "./App.css";
import LogoFull from "./assets/images/logo-full.svg?react";
import { Upload } from "./components/Upload";
import { formSchema, type FormValues, type FormInput } from "./lib/formSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./components/Input";

const onSubmit = (data: FormValues) => {
  console.log(data);
};

const App = () => {
  const { control, handleSubmit } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { avatar: null, fullName: "", email: "", username: "" },
    mode: "onTouched",
  });

  return (
    <div className="flex flex-col items-center py-4 gap-5 px-2">
      <header>
        <LogoFull className="w-20.75" aria-label="Coding Conf" />
      </header>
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
        </form>
      </main>
    </div>
  );
};

export default App;
