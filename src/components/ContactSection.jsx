import { useEffect, useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { TOURNAMENT_INFO } from '../data/tournamentData';
import { useToast } from '../context/ToastContext';
import SocialLinks from './SocialLinks';

export default function ContactSection({ defaultEnquiryType = 'General Enquiry' }) {
  const { addToast } = useToast();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    enquiryType: defaultEnquiryType,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, enquiryType: defaultEnquiryType }));
  }, [defaultEnquiryType]);

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('ksl2026_enquiries') || '[]');
      existing.push({ ...form, submittedAt: new Date().toISOString() });
      localStorage.setItem('ksl2026_enquiries', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
    addToast('Thank you! Your enquiry has been received by the KSL 2026 team.', 'success');
  };

  return (
    <section id="contact" className="py-20 bg-[#FFF5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block rounded-full bg-white border border-red-200 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#DC0808]">
            Get In Touch
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-slate-900">
            CONTACT <span className="text-[#DC0808]">US</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Have questions about player registration, team participation, or brand sponsorship? Reach out to our organizing committee.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Organizer Details Card in KSL Red */}
          <div className="lg:col-span-5 rounded-3xl bg-red-gradient text-white p-6 sm:p-8 space-y-6 shadow-2xl shadow-red-600/25">
            <div>
              <h3 className="font-bebas text-3xl text-white">ORGANIZER DESK</h3>
              <p className="text-sm text-red-100 mt-1">{TOURNAMENT_INFO.organizer}</p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-white">{TOURNAMENT_INFO.venue}</div>
                  <div className="text-red-100 text-xs mt-0.5">{TOURNAMENT_INFO.venueAddress}</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-white">Email Address</div>
                  <a
                    href={`mailto:${TOURNAMENT_INFO.contactEmail}`}
                    className="text-red-100 text-xs hover:text-white transition"
                  >
                    {TOURNAMENT_INFO.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-white">Phone</div>
                  <div className="text-red-100 text-xs">{TOURNAMENT_INFO.contactPhone}</div>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a
              href={`https://wa.me/${TOURNAMENT_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello KSL 2026 Organizing Team! I would like to connect regarding Konnagar Super League 2026.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-white text-[#C80707] font-extrabold text-xs uppercase tracking-wider px-5 py-3.5 hover:bg-red-50 transition shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>

            {/* Social Links */}
            <div className="pt-3 border-t border-white/25 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-red-100">
                Follow KSL 2026
              </span>
              <SocialLinks variant="on-red" />
            </div>
          </div>

          {/* Enquiry Form Card in Pure White */}
          <div className="lg:col-span-7 ksl-white-card rounded-3xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-14 h-14 text-[#DC0808] mx-auto" />
                <h3 className="font-bebas text-3xl text-slate-900">ENQUIRY RECEIVED</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-900">{form.name}</strong>. Our organizing
                  committee will get back to you regarding your{' '}
                  <strong className="text-[#DC0808]">{form.enquiryType}</strong> shortly.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        enquiryType: defaultEnquiryType,
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-red-gradient text-white text-xs font-extrabold uppercase tracking-wider"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-bebas text-3xl text-slate-900">SEND AN ENQUIRY</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold uppercase text-slate-700 mb-1.5">Your Name *</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name or company name"
                      className="w-full rounded-xl bg-slate-50 border border-red-200 px-4 py-2.5 text-slate-900 focus:border-[#DC0808] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-slate-700 mb-1.5">Phone / WhatsApp *</label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98300 XXXXX"
                      className="w-full rounded-xl bg-slate-50 border border-red-200 px-4 py-2.5 text-slate-900 focus:border-[#DC0808] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-slate-700 mb-1.5">Email Address *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-slate-50 border border-red-200 px-4 py-2.5 text-slate-900 focus:border-[#DC0808] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-slate-700 mb-1.5">Enquiry Type</label>
                    <select
                      value={form.enquiryType}
                      onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                      className="w-full rounded-xl bg-slate-50 border border-red-200 px-4 py-2.5 text-slate-900 focus:border-[#DC0808] focus:bg-white focus:outline-none"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Sponsorship Enquiry">Sponsorship Enquiry</option>
                      <option value="Player Registration Support">Player Registration Support</option>
                      <option value="Media & Press">Media &amp; Press</option>
                    </select>
                  </div>
                </div>

                <div className="text-xs">
                  <label className="block font-bold uppercase text-slate-700 mb-1.5">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your general or sponsorship enquiry..."
                    className="w-full rounded-xl bg-slate-50 border border-red-200 px-4 py-2.5 text-slate-900 focus:border-[#DC0808] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-red-gradient text-white font-extrabold text-xs uppercase tracking-wider px-7 py-3.5 rounded-xl shadow-lg shadow-red-600/25 hover:brightness-110 transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
