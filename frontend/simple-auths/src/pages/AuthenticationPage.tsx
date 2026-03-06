import { useState } from "react";
import SignIn from "../components/SignIn";
import SignUp from "../components/SignUp";

export default function AuthenticationPage() {
  const [flag, setFlag] = useState(true);

  const Component = flag ? SignUp : SignIn;

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <div className="w-[420px] bg-base-100 shadow-xl rounded-xl p-6">
        {/* Toggle */}
        <div className="tabs tabs-boxed mb-6">
          <button
            className={`tab flex-1 ${!flag ? "tab-active" : ""}`}
            onClick={() => setFlag(false)}
          >
            Sign In
          </button>

          <button
            className={`tab flex-1 ${flag ? "tab-active" : ""}`}
            onClick={() => setFlag(true)}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <Component />
      </div>
    </div>
  );
}
