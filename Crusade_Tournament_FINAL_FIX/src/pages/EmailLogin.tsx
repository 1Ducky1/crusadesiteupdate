import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function EmailLogin() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [step, setStep] = useState<"email" | "token">("email");
  const [, navigate] = useLocation();

  const requestLoginMutation = trpc.emailAuth.requestLoginLink.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
      setStep("token");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const verifyTokenMutation = trpc.emailAuth.verifyToken.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
      // Store email in localStorage for admin panel
      localStorage.setItem("adminEmail", data.email);
      // Redirect to admin panel
      setTimeout(() => navigate("/admin"), 1000);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleRequestLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    requestLoginMutation.mutate({ email });
  };

  const handleVerifyToken = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      toast.error("Please enter the token");
      return;
    }
    verifyTokenMutation.mutate({ token });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-rust-900 to-black flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-black border-2 border-rust-700 shadow-2xl">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-center text-rust-400 mb-2">ADMIN LOGIN</h1>
          <p className="text-center text-gray-400 mb-8">Enter your authorized email to access the admin panel</p>

          {step === "email" ? (
            <form onSubmit={handleRequestLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full bg-rust-950 border-rust-700 text-white placeholder-gray-500"
                  disabled={requestLoginMutation.isPending}
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-rust-600 to-rust-700 hover:from-rust-700 hover:to-rust-800 text-white font-bold py-2 px-4 rounded-lg transition-all duration-200"
                disabled={requestLoginMutation.isPending}
              >
                {requestLoginMutation.isPending ? "Sending..." : "Send Login Link"}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyToken} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Login Token</label>
                <p className="text-xs text-gray-400 mb-3">
                  A login token has been sent to <span className="text-rust-400 font-semibold">{email}</span>
                </p>
                <Input
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="Paste your login token here"
                  className="w-full bg-rust-950 border-rust-700 text-white placeholder-gray-500"
                  disabled={verifyTokenMutation.isPending}
                />
              </div>
              <div className="flex gap-3">
                <Button
                  type="button"
                  onClick={() => {
                    setStep("email");
                    setToken("");
                  }}
                  variant="outline"
                  className="flex-1 border-rust-700 text-rust-400 hover:bg-rust-950"
                  disabled={verifyTokenMutation.isPending}
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-rust-600 to-rust-700 hover:from-rust-700 hover:to-rust-800 text-white font-bold py-2 px-4 rounded-lg transition-all duration-200"
                  disabled={verifyTokenMutation.isPending}
                >
                  {verifyTokenMutation.isPending ? "Verifying..." : "Verify Token"}
                </Button>
              </div>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-rust-700 space-y-4">
            <p className="text-xs text-gray-500 text-center">
              Only authorized admin emails can access this panel.
            </p>
            <Button
              onClick={() => navigate("/")}
              variant="outline"
              className="w-full border-rust-700 text-rust-400 hover:bg-rust-950"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
