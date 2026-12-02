/**
 * Route layout for /topicModeling: forces static rendering and wraps children in a main element with -mt-20.
 * Imports `MenuDrawer` and never renders it; the function is named `ImagesLayout`.
 */

export const dynamic = "force-static";
import MenuDrawer from "../components/ui/MenuDrawer";

export default function ImagesLayout({ children }: any) {
  return <main className="-mt-20 h-full">{children}</main>;
}
