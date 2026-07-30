import { INSTAGRAM_URL, LINKEDIN_URL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/70 px-6 md:px-12 lg:px-20 py-12">
      <div className="container-wide flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-display text-lg text-cream">Beverley Harding</p>

        <div className="flex items-center gap-8">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-cream/50 hover:text-cream transition-colors duration-200"
          >
            Instagram
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-cream/50 hover:text-cream transition-colors duration-200"
          >
            LinkedIn
          </a>
        </div>

        <p className="text-sm text-cream/40">
          &copy; 2026 Beverley Harding. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
