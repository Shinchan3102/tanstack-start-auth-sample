import { createServerFn } from "@tanstack/react-start";
import { getCookie, getRequestHeaders, parseCookies } from "@tanstack/react-start/server";
import { authClient } from "./auth";

export const getSessionServer = createServerFn({
  method: 'GET'
})
  .validator(() => ({}))
  .handler(async () => {
    try {
      // Get all request headers
      const headers = getRequestHeaders();
      console.log("All headers from getRequestHeaders():", headers);
      
      // Get cookies using different methods
      const parsedCookies = parseCookies();
      const sessionToken = getCookie('better-auth.session_token');
      
      console.log("Parsed cookies from parseCookies():", parsedCookies);
      console.log("Session token from getCookie():", sessionToken);
      
      // Check if we have any cookies
      if (!parsedCookies || Object.keys(parsedCookies).length === 0) {
        console.warn('No cookies found in request, skipping session fetch');
        return null;
      }
      
      // Try to get session with different header configurations
      console.log("Attempting to get session with headers:", headers);
      
      const session = await authClient.getSession({
        fetchOptions: {
          headers: headers as any,
        }
      });

      console.log("Session response:", session);
      
      return {
        user: session?.data?.user || null,
        session: session?.data?.session || null,
      };
      
    } catch (error) {
      console.error('Failed to get session:', error);
      return {
        user: null,
        session: null,
      };
    }
  });

export const authQueries = {
  session: () => ({
    queryKey: ["auth", "session"],
    queryFn: () => getSessionServer(),
  }),
};