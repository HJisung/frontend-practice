"use client";
import React from "react";
import BannerCarousel from "./banner";
import { usePathname } from "next/navigation";
import LayoutHeader from "./header";

const HIDDEN_BANNERS = [
  "/boards/new",
  "/boards/:id/edit",
  "/product/new",
  "/product/:id/edit",
  "/product/:id",
  "/product",
  "/user",
  "/user/points",
  "/user/password",
  "/login/join",
  "/login",
];
const HIDDEN_HEADER = ["/login/join", "/login"];

const matchRoute = (pattern: string, path: string) => {
  const regex = new RegExp("^" + pattern.replace(/:[^/]+/g, "[^/]+") + "$");
  return regex.test(path);
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathName = usePathname();
  const isHiddenBanner = HIDDEN_BANNERS.some((p) => matchRoute(p, pathName));
  const isHiddenHeader = HIDDEN_HEADER.some((p) => matchRoute(p, pathName));
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {!isHiddenHeader && <LayoutHeader />}
      {!isHiddenBanner && <BannerCarousel />}
      {children}
    </div>
  );
}
