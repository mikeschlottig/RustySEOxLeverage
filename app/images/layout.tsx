/**
 * Layout for the /images route: a top bar holding MenuDrawer above the page content.
 * Static export (dynamic = force-static); the main element carries a -mt-20 top margin.
 */

export const dynamic = "force-static";
import MenuDrawer from "../components/ui/MenuDrawer";

export default function ImagesLayout({ children }: any) {
  return (
    <main className="-mt-20 h-full">
      <div className="dark:bg-brand-darker w-full bg-white border-b dark:border-b-brand-dark h-11">
        <div className="pt-2">
          <MenuDrawer />
        </div>
      </div>
      {children}
    </main>
  );
}
