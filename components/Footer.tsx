import { INSTAGRAM_URL, LINKEDIN_URL } from "@/lib/constants";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="bg-forest text-cream px-5 md:px-12 pt-24 pb-12">
      <div className="container-wide">
        <div className="flex flex-col items-center text-center gap-8">
          {/* P11: Wordmark — same component as header */}
          <Wordmark textColor="text-cream" />

          <div className="flex items-center gap-8">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow text-cream/50 hover:text-cream transition-colors duration-200"
            >
              Instagram
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow text-cream/50 hover:text-cream transition-colors duration-200"
            >
              LinkedIn
            </a>
          </div>

          <p className="eyebrow text-cream/30">
            &copy; 2026 Beverley Harding. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
