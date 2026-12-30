import { Button } from "@/components/Button";

export const metadata = { title: "Page not found | Maneesh Kumar" };

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-emerald text-white">
      <div className="wrap">
        <h1 className="display text-[clamp(2.5rem,10vw,6rem)]">Page not found</h1>
        <p className="mt-5 mb-8 text-lg">This address does not exist. Everything is on the home page.</p>
        <Button href="/">Go to the home page</Button>
      </div>
    </main>
  );
}
