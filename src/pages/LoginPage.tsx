import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useAuthStore from "../store/authStore";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

function LoginPage() {
  const [username, setUsername] = useState("");

  const login = useAuthStore((state) => state.login);

  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username.trim()) return;

    login(username);

    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100">

      <div className="w-full max-w-md bg-white rounded-xl shadow-lg border p-8">

        <h1 className="text-3xl font-bold mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-500 mb-6">
          Login to continue to CourseMS.
        </p>

        <div className="space-y-5">

          <div>
            <Label htmlFor="username">
              Username
            </Label>

            <Input
              id="username"
              placeholder="Enter your username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />
          </div>

          <Button
            className="w-full"
            onClick={handleLogin}
          >
            Login
          </Button>

        </div>

      </div>

    </div>
  );
}

export default LoginPage;