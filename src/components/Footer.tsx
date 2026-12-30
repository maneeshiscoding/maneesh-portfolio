import { HopWord } from "./HopWord";
import { navigation, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pt-14 text-white">
      <div className="wrap @container">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <p className="max-w-sm text-lg font-semibold">{profile.subheadline}</p>
          <nav aria-label="Footer">
            <ul className="flex max-w-lg flex-wrap gap-x-6 gap-y-1 md:justify-end">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="inline-flex min-h-11 items-center text-white/80 hover:text-white hover:underline hover:underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12">
          <HopWord text={profile.name} />
        </div>
        <p className="mt-10 border-t border-white/20 py-6 text-sm text-white/70">
          © {new Date().getFullYear()} {profile.name}. Product names mentioned belong to their owners.
        </p>
      </div>
    </footer>
  );
}
