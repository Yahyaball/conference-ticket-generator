import "./App.css";
import LogoFull from "./assets/images/logo-full.svg?react";
import { Upload } from "./components/Upload";

const App = () => {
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
        <div>
          <Upload />
        </div>
      </main>
    </div>
  );
};

export default App;
