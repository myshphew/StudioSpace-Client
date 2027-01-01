"use client";

import { createContext, useContext, useEffect } from "react";
import { toast } from "sonner";
import useSWR from "swr";
import { api, errorMessage } from "@/lib/api";
import { ensureUserContent } from "@/lib/demo/store";
import type { User } from "@/lib/types";

const LOGGED_OUT_NOTE = "studiospace.logged-out";

interface SessionValue {
  /** The signed-in person, or null. */
  user: User | null;
  /**
   * True once the server has said who is signed in. Until then nobody knows,
   * so never send anyone to Login while this is false.
   */
  ready: boolean;
  /** Set when the server couldn't be asked. That isn't the same as signed out. */
  error: unknown;
  /** Ask the server again, for example after logging in or editing the profile. */
  refresh: () => Promise<unknown>;
  logOut: () => Promise<void>;
}

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const { data, error, mutate } = useSWR<{ user: User } | null>("/auth/get-session");
  const user = data?.user;

  const logOut = async () => {
    try {
      await api("/auth/sign-out", { method: "POST", body: {} });
    } catch (problem) {
      toast.error(errorMessage(problem));
      return;
    }
    // A full page load, so nothing private stays in memory for the next person.
    window.sessionStorage.setItem(LOGGED_OUT_NOTE, "1");
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/");
  };

  useEffect(() => {
    if (!window.sessionStorage.getItem(LOGGED_OUT_NOTE)) return;
    window.sessionStorage.removeItem(LOGGED_OUT_NOTE);
    toast.success("You're logged out.");
  }, []);

  // Studios and bookings are still samples in the browser.
  useEffect(() => {
    if (user) ensureUserContent(user.id, user.name);
  }, [user]);

  return (
    <SessionContext
      value={{
        user: user ?? null,
        ready: data !== undefined,
        error: data === undefined ? error : undefined,
        refresh: () => mutate(),
        logOut,
      }}
    >
      {children}
    </SessionContext>
  );
}

export function useSession() {
  const session = useContext(SessionContext);
  if (!session) throw new Error("useSession needs SessionProvider above it.");
  return session;
}
