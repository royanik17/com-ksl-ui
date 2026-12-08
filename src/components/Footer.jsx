import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { TOURNAMENT_INFO } from '../data/tournamentData';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="bg-[#9E0404] text-white border-t-4 border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="space-y-4">
          <div className="inline-block rounded-xl overflow-hidden border-2 border-white bg-[#F70000] p-1.5 shadow-lg">
            <img
              src={TOURNAMENT_INFO.logoUrl}
              alt="Konnagar Super League Official Logo"
              className="h-14 w-auto object-contain rounded-lg"
            />
          </div>
          <p className="text-sm text-red-100 leading-relaxed">
            {TOURNAMENT_INFO.tagline} Celebrating local football talent, teamwork, and community spirit in Konnagar.
          </p>
          <SocialLinks variant="on-red" />
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white mb-4">
            Quick Navigation
          </h3>
          <ul className="space-y-2 text-sm text-red-100">
            <li><a href="#home" className="hover:text-white transition">Home</a></li>
            <li><a href="#about" className="hover:text-white transition">About KSL</a></li>
            <li><a href="#vision" className="hover:text-white transition">Our Vision &amp; Mission</a></li>
            <li><a href="#teams" className="hover:text-white transition">Meet The Teams</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white mb-4">
            League Showcase
          </h3>
          <ul className="space-y-2 text-sm text-red-100">
            <li><a href="#sponsors" className="hover:text-white transition">Sponsors &amp; Partners</a></li>
            <li><a href="#highlights" className="hover:text-white transition">Tournament Highlights</a></li>
            <li><a href="#awards" className="hover:text-white transition">Awards &amp; Recognition</a></li>
            <li><a href="#news" className="hover:text-white transition">Latest News</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white mb-4">
            Contact &amp; Venue
          </h3>
          <div className="space-y-3 text-sm text-red-100">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
              <span>
                {TOURNAMENT_INFO.venue}
                <br />
                <span className="text-xs text-red-200">{TOURNAMENT_INFO.venueAddress}</span>
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-white shrink-0" />
              <span>{TOURNAMENT_INFO.contactEmail}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-white shrink-0" />
              <span>{TOURNAMENT_INFO.contactPhone}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#7D0303] border-t border-white/25 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-red-100">
          <span>Copyright © 2026 Konnagar Super League.</span>
          <span className="inline-flex items-center gap-1.5 font-extrabold tracking-[0.2em] text-white uppercase">
            MADE FOR THE LOVE OF FOOTBALL <Heart className="w-3.5 h-3.5 text-white fill-white" />
          </span>
        </div>
      </div>
    </footer>
  );
}
