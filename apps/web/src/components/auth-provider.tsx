import React, { useState, useEffect } from "react";
import { useRouteContext } from "@tanstack/react-router";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const routeContext = useRouteContext({ from: '__root__' })
  
  console.log("Route context:", routeContext);
  
  return (
    <AuthContext.Provider value={{
      session: routeContext?.session,
      isAuthenticated: routeContext?.isAuthenticated
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const AuthContext = React.createContext<{
  session: any | null
  isAuthenticated: boolean
}>({
  session: null,
  isAuthenticated: false
})

export const useAuth = () => {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}