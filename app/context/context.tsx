"use client";

import { createContext } from "react";
import { NotificationContextProps } from "../interface/context";



export const NotificationContext = createContext<NotificationContextProps | undefined>(undefined);