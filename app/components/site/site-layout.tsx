import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";

export function SiteLayout() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <div className="">
        <Outlet />
      </div>
      <Footer />
    </main>
  );
}

export default SiteLayout;
