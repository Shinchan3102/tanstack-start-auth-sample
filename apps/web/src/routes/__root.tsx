/// <reference types="vite/client" />
import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import * as React from "react";
import type { QueryClient } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { scan } from "react-scan";
import { getSessionServer } from "@/lib/auth-queries";
import { AuthProvider } from "@/components/auth-provider";


scan({
  enabled: true,
});

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  beforeLoad: async ({ context }) => {
    try {
      const session = await context.queryClient.fetchQuery({
        queryKey: ["auth", "session"],
        queryFn: () => getSessionServer(),
      });

      console.log("Session fetched:", session);

      if (session !== null) {
        context.queryClient.setQueryData(["auth", "session"], session);

        return {
          session,
          isAuthenticated: !!session?.user
        }
      }

      return {
        session: null,
        isAuthenticated: false
      }
    } catch (error) {
      console.error("Auth check failed:", error)

      return {
        session: null,
        isAuthenticated: false
      }
    }
  },
  errorComponent: (props) => {
    return (
      <RootDocument>
        Error
      </RootDocument>
    );
  },
  notFoundComponent: () => <div>Not Found</div>,
  // component: RootDocument,
  shellComponent: RootDocument,
  ssr: true,
});

// function RootComponent() {
//   return (
//     <RootDocument>
//       <Outlet />
//     </RootDocument>
//   )
// }

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <AuthProvider>
          {children}
          <Scripts />
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
