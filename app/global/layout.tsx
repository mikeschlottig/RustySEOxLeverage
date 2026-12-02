/**
 * Layout for the /global route: a force-static wrapper that gives its children a -mt-20 top margin.
 * Imports MenuDrawer but does not render it. The default export is named ImagesLayout.
 */

export const dynamic = "force-static";
import MenuDrawer from "../components/ui/MenuDrawer";

export default function ImagesLayout({ children }: any) {
  return <main className="-mt-20 h-full">{children}</main>;
}
