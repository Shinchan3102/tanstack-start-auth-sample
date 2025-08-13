import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/components/auth-provider";
import { authClient } from "@/lib/auth";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const { session, isAuthenticated } = useAuth();
  const handleLogin = async (provider: "github" | "google") => {
    await authClient.signIn.social({
      provider,
      callbackURL: `${window.location.origin}`,
    });
  };

  const handleLogout = async () => {
    await authClient.signOut();
    window.location.reload();
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Minimal Auth Example</h1>

      <div style={{
        background: "#f5f5f5",
        padding: "1rem",
        borderRadius: "8px",
        marginBottom: "2rem"
      }}>
        <h3>Debug Info</h3>
        <p><strong>Authenticated:</strong> {isAuthenticated ? "Yes" : "No"}</p>
        <p><strong>Session:</strong> {session ? "Present" : "Not found"}</p>
        {session?.user && (
          <>
            <p><strong>User ID:</strong> {session.user.id}</p>
            <p><strong>Email:</strong> {session.user.email}</p>
          </>
        )}
      </div>

      {!isAuthenticated ? (
        <div>
          <h2>Sign In</h2>

          <div style={{ marginBottom: "1rem" }}>
            <button
              onClick={() => handleLogin("google")}
              style={{ padding: "0.5rem 1rem" }}
            >
              Sign in with Google
            </button>
          </div>
        </div>
      ) : (
        <div>
          <h2>Welcome!</h2>
          <p>You are successfully authenticated.</p>
          <button
            onClick={handleLogout}
            style={{ padding: "0.5rem 1rem" }}
          >
            Sign Out
          </button>
        </div>
      )}

      <div style={{ marginTop: "3rem" }}>
        <h3>Testing Cookie Issue</h3>
        <button
          onClick={async () => {
            const response = await fetch("http://localhost:8080/test-cookies", {
              credentials: "include",
            });
            const data = await response.json();
            console.log("Cookie test result:", data);
            alert("Check console for cookie test results");
          }}
          style={{ padding: "0.5rem 1rem" }}
        >
          Test Cookies on API
        </button>
      </div>
    </div>
  );
}