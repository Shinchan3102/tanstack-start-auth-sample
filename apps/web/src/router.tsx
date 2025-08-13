import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { routerWithQueryClient } from "@tanstack/react-router-with-query";
import { routeTree } from "./routeTree.gen";
import { queryClient } from "./lib/query-client";

export function createRouter() {
  return routerWithQueryClient(
    createTanStackRouter({
      routeTree,
      context: { queryClient },
      // defaultPreload: 'intent',
      defaultErrorComponent: () => <div>Error</div>,
      defaultNotFoundComponent: () => <div>Not Found</div>,
      defaultSsr: false,
    }),
    queryClient
  );
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}
