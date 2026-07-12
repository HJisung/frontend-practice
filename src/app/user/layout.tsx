"use client";

import { withLoginCheck } from "@/commons/hocs/withLoginCheck";

import UserMain from "@/components/user/layout";

import React from "react";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return withLoginCheck(() => <UserMain />)({ children });
}
