import React from "react";
import { ALL_FONT_VARS_CLASS } from "@/lib/fonts";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={ALL_FONT_VARS_CLASS}>{children}</div>;
}
