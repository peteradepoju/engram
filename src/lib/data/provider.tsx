"use client";

import { useEffect } from "react";
import { loadStore } from "./store";
import { startSync } from "./sync";

/** Reads the device copy on the first render, then keeps Drive in step if an account is connected. */
export function AppData() {
  useEffect(() => {
    void loadStore().then(() => startSync());
  }, []);
  return null;
}
