"use client";
import { useState } from "react";
import { Mail, Lock, User } from "lucide-react";
import { useRouter } from "next/navigation";

function Page() {
  const router = useRouter();
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupMessage, setSignupMessage] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [loginSuccess, setLoginSuccess] = useState<boolean | null>(null);

  const handleSignup = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: signupName,
          email: signupEmail,
          password: signupPassword,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSignupMessage("Sign Up successful!");
        setShowSignup(false);

        setTimeout(() => {
          setSignupMessage("");
        }, 3000);
      } else {
        setSignupMessage(data.message || "Sign Up failed");

        setTimeout(() => {
          setSignupMessage("");
        }, 3000);
      }
    } catch (error) {
      setSignupMessage("Server error");
      console.error(error);

      setTimeout(() => {
        setSignupMessage("");
      }, 3000);
    }
  };

  const handleLogin = async () => {
    if (!loginEmail || !loginPassword) {
      setLoginMessage("Please enter email and password");
      setLoginSuccess(false);
      setTimeout(() => setLoginMessage(""), 3000);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });

      const data = await res.json();

      if (res.ok) {
        setLoginMessage("Login successful!");
        setLoginSuccess(true);
        setShowLogin(false);

        setTimeout(() => router.push("/home"), 1000);
      } else {
        setLoginMessage(data.message || "Login failed");
        setLoginSuccess(false);
      }

      setTimeout(() => setLoginMessage(""), 3000);
    } catch (error) {
      console.error("Login fetch error:", error);
      setLoginMessage("Server error");
      setLoginSuccess(false);
      setTimeout(() => setLoginMessage(""), 3000);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="hero min-h-screen bg-black text-white">
        <div className="hero-content flex-col text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-blue-400">
            NextCRUD
          </h1>
          <p className="mt-6 max-w-xl text-gray-400 text-lg">
            A modern full-stack CRUD application built with Next.js, Node.js,
            and MongoDB.
          </p>
          <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
            <button
              className="btn btn-primary btn-lg text-black"
              onClick={() => setShowLogin(true)}>
              Log In
            </button>

            <button
              className="btn btn-outline btn-lg text-blue-400 border-blue-500"
              onClick={() => setShowSignup(true)}>
              Sign Up
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 bg-zinc-900">
        <h2 className="text-3xl font-bold text-center text-blue-400">
          Features
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            "Fast & Modern Stack",
            "Secure Authentication",
            "Real-time Data Management",
          ].map((feature) => (
            <div
              key={feature}
              className="card bg-black border border-blue-500/20 shadow-md rounded-xl p-6 text-center">
              <div className="card-body">
                <p className="text-lg text-gray-300">{feature}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold text-blue-400">
          Ready to build something awesome?
        </h2>
        <p className="mt-4 text-gray-400">
          Start creating, managing, and scaling your data today.
        </p>
        <button className="mt-6 btn btn-primary btn-lg text-black">
          Start Now
        </button>
      </section>

      {showLogin && (
        <div className="modal modal-open">
          <div className="modal-box relative bg-zinc-900 text-white">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Lock className="w-6 h-6 text-blue-400" /> Log In
            </h3>

            <div className="flex items-center gap-2 mt-4">
              <Mail className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="input input-bordered w-full bg-black text-white"
              />
            </div>

            <div className="flex items-center gap-2 mt-2">
              <Lock className="w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="input input-bordered w-full bg-black text-white"
              />
            </div>

            <div className="modal-action mt-4 flex flex-col gap-2">
              <button className="btn btn-primary w-full" onClick={handleLogin}>
                Log In
              </button>
              <button
                className="btn btn-outline w-full"
                onClick={() => setShowLogin(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showSignup && (
        <div className="modal modal-open">
          <div className="modal-box relative bg-zinc-900 text-white">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <User className="w-6 h-6 text-blue-400" /> Sign Up
            </h3>

            <div className="flex items-center gap-2 mt-2">
              <User className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                className="input input-bordered w-full bg-black text-white"
              />
            </div>

            <div className="flex items-center gap-2 mt-2">
              <Mail className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                className="input input-bordered w-full bg-black text-white"
              />
            </div>

            <div className="flex items-center gap-2 mt-2">
              <Lock className="w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="Password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                className="input input-bordered w-full bg-black text-white"
              />
            </div>

            <div className="modal-action mt-4 flex flex-col gap-2">
              <button className="btn btn-primary w-full" onClick={handleSignup}>
                Sign Up
              </button>
              <button
                className="btn btn-outline w-full"
                onClick={() => setShowSignup(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {signupMessage && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="alert alert-success shadow-lg w-96 text-lg flex items-center gap-2 pointer-events-auto">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="stroke-current flex-shrink-0 w-8 h-8"
              fill="none"
              viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>{signupMessage}</span>
          </div>
        </div>
      )}

      {loginMessage && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div
            className={`alert ${
              loginSuccess ? "alert-success" : "alert-error"
            } shadow-lg w-96 text-lg flex items-center gap-2 pointer-events-auto`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="stroke-current flex-shrink-0 w-8 h-8"
              fill="none"
              viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={loginSuccess ? "M5 13l4 4L19 7" : "M6 18L18 6M6 6l12 12"}
              />
            </svg>
            <span>{loginMessage}</span>
          </div>
        </div>
      )}
    </main>
  );
}

export default Page;
