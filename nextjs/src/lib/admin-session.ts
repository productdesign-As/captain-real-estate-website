"use client";

import { useStored, writeStored } from "./storage";

/* PROTOTYPE: staff log-in for this browser tab. Any email and password work. Replaced by the CMS's own accounts. */

const KEY = "cre3-admin";

export const useStaffLoggedIn = () => useStored("session", KEY) === "1";

export const logInStaff = () => writeStored("session", KEY, "1");

export const logOutStaff = () => writeStored("session", KEY, null);
