/**
 * Left vertical navigation bar: a Tauri logo image above the MenuDrawer component.
 * The logo is loaded at runtime from https://tauri.app/logo.svg (external network request).
 * Imports MENUS from `@/app/Data/Menus` but never uses it. Exports default `VerticalNavBar`.
 */

"use client";

import { MENUS } from "@/app/Data/Menus";
import MenuDrawer from "./MenuDrawer";

function VerticalNavBar() {
  return (
    <div className="min-h-screen w-32 border">
      <div>
        <img
          src="https://tauri.app/logo.svg"
          alt="Tauri Logo"
          className="mx-auto"
        />
      </div>

      <section className="flex flex-col justify-center items-center">
        <MenuDrawer />
      </section>
    </div>
  );
}

export default VerticalNavBar;
