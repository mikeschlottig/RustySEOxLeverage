/**
 * Layout for the /ppc route: a full-height main that mounts the Sonner Toaster.
 * Static export (dynamic = force-static); the main element carries a -mt-24 top margin and hides overflow.
 */

export const dynamic = "force-static";
import { Toaster } from "@/components/ui/sonner";
import MenuDrawer from "../components/ui/MenuDrawer";

export default function Layout({ children }: any) {
  return (
    <main className="-mt-24 h-screen overflow-hidden">
      {children}
      <Toaster />
    </main>
  );
}
