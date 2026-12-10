
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
    CalendarDays,
    Clock,
    MapPin,
    Trophy,
    Users,
    Megaphone,
    Navigation,
    ChevronLeft,
    ChevronRight,
    ZoomIn,
    ZoomOut,
    FileText,
    Download,
} from 'lucide-react';

import { Document, Page, pdfjs } from 'react-pdf';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
).toString();

export default function AuctionAnnouncement() {
    const rulesPdf = '/documents/KSL_2026_Auction_Rules_Book.pdf';

    const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);
    const [zoom, setZoom] = useState(1);
    const [containerWidth, setContainerWidth] = useState(650);
    const [pdfError, setPdfError] = useState(false);

    const viewerRef = useRef(null);

    // Responsive PDF width
    useEffect(() => {
        if (!viewerRef.current) return;

        const observer = new ResizeObserver((entries) => {
            const width = entries[0]?.contentRect?.width;

            if (width) {
                setContainerWidth(width);
            }
        });

        observer.observe(viewerRef.current);

        return () => observer.disconnect();
    }, []);

    const onDocumentLoadSuccess = ({ numPages }) => {
        setNumPages(numPages);
        setPageNumber(1);
        setPdfError(false);
    };

    const pdfWidth = Math.min(
        Math.max(containerWidth - 40, 220),
        650
    );

    const changePage = (offset) => {
        setPageNumber((previous) =>
            Math.min(Math.max(previous + offset, 1), numPages || 1)
        );
    };

    const zoomIn = () => {
        setZoom((previous) => Math.min(previous + 0.1, 1.8));
    };

    const zoomOut = () => {
        setZoom((previous) => Math.max(previous - 0.1, 0.6));
    };

    return (
        <section
            id="auction-announcement"
            className="py-12 sm:py-16 bg-[#160909] relative overflow-hidden"
        >
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-72 h-72 bg-red-600/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-500/10 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-xs sm:text-sm font-bold tracking-widest uppercase mb-5">
                        <Megaphone size={16} />
                        Official Announcement
                    </div>

                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight">
                        Player <span className="text-red-500">Auction</span>
                    </h2>

                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
                        The countdown begins! Get ready for the Konnagar
                        Super League 2026 Player Auction.
                    </p>
                </motion.div>

                {/* Auction Information Cards */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10"
                >
                    {/* Date */}
                    <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 hover:border-red-500/50 transition-all duration-300">
                        <div className="w-11 h-11 rounded-xl bg-red-500/15 flex items-center justify-center mb-4">
                            <CalendarDays className="text-red-400" size={23} />
                        </div>

                        <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-2">
                            Auction Date
                        </p>

                        <h3 className="text-xl sm:text-2xl font-black text-white">
                            12 DECEMBER 2026
                        </h3>

                        <p className="text-gray-400 text-sm mt-2">
                            Saturday
                        </p>
                    </div>

                    {/* Time */}
                    <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 hover:border-yellow-500/50 transition-all duration-300">
                        <div className="w-11 h-11 rounded-xl bg-yellow-500/15 flex items-center justify-center mb-4">
                            <Clock className="text-yellow-400" size={23} />
                        </div>

                        <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-2">
                            Auction Time
                        </p>

                        <h3 className="text-xl sm:text-2xl font-black text-white">
                            11:00 AM – 2:00 PM
                        </h3>

                        <p className="text-gray-400 text-sm mt-2">
                            Please arrive on time.
                        </p>
                    </div>

                    {/* Venue */}
                    <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 hover:border-green-500/50 transition-all duration-300">
                        <div className="w-11 h-11 rounded-xl bg-green-500/15 flex items-center justify-center mb-4">
                            <MapPin className="text-green-400" size={23} />
                        </div>

                        <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-2">
                            Auction Venue
                        </p>

                        <h3 className="text-xl sm:text-2xl font-black text-white">
                            DEBWRICK'S HOUSE
                        </h3>

                        <p className="text-gray-400 text-sm mt-2">
                            Near Red Sun Club, Konnagar
                        </p>
                    </div>
                </motion.div>

                {/* Venue Details */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-red-600/15 to-yellow-500/10 border border-red-500/20 rounded-2xl p-5 sm:p-6 mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                    <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-xl bg-red-500/20 flex items-center justify-center shrink-0">
                            <Navigation className="text-red-400" size={22} />
                        </div>

                        <div>
                            <h3 className="text-white font-black text-lg uppercase">
                                Auction Location
                            </h3>

                            <p className="text-gray-400 text-sm mt-1">
                                Debwrick's House, Near Red Sun Club,
                                Konnagar, West Bengal.
                            </p>
                        </div>
                    </div>

                    <div className="text-xs sm:text-sm font-bold text-yellow-400 uppercase tracking-widest">
                        Be There. Be Ready.
                    </div>
                </motion.div>

                {/* Important Instructions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10"
                >
                    <div className="flex items-center gap-3 mb-5">
                        <Users className="text-red-400" size={23} />

                        <h3 className="text-xl sm:text-2xl font-black text-white uppercase">
                            Important Instructions
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
                            <p className="text-white font-bold mb-2">
                                Be Punctual
                            </p>

                            <p className="text-gray-400 text-sm leading-relaxed">
                                All players and team representatives are
                                requested to arrive before the scheduled
                                auction time.
                            </p>
                        </div>

                        <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5">
                            <p className="text-white font-bold mb-2">
                                Review the Rulebook
                            </p>

                            <p className="text-gray-400 text-sm leading-relaxed">
                                Please read the official auction rules and
                                regulations carefully before attending.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Compact PDF Rulebook Viewer */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-[#100707] border border-white/10 rounded-xl overflow-hidden shadow-xl max-w-4xl mx-auto"
                >
                    {/* Viewer Header */}
                    <div className="p-3 sm:p-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-red-500/15 flex items-center justify-center shrink-0">
                                <FileText className="text-red-400" size={21} />
                            </div>

                            <div>
                                <h3 className="text-white font-black text-xs sm:text-sm uppercase tracking-wide">
                                    KSL 2026 Auction Rulebook
                                </h3>

                                <p className="text-gray-500 text-[10px] sm:text-xs mt-1">
                                    Official Tournament Document
                                </p>
                            </div>
                        </div>

                        {/* PDF Controls */}
                        <div className="flex flex-wrap items-center gap-2">

                            <button
                                onClick={() => changePage(-1)}
                                disabled={pageNumber <= 1}
                                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-white hover:bg-red-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition"
                                aria-label="Previous page"
                            >
                                <ChevronLeft size={17} />
                            </button>

                            <span className="text-gray-300 text-xs font-bold min-w-[55px] text-center">
                                {pageNumber} / {numPages || '--'}
                            </span>

                            <button
                                onClick={() => changePage(1)}
                                disabled={!numPages || pageNumber >= numPages}
                                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-white hover:bg-red-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition"
                                aria-label="Next page"
                            >
                                <ChevronRight size={17} />
                            </button>

                            <div className="hidden sm:block w-px h-6 bg-white/10 mx-1" />

                            <button
                                onClick={zoomOut}
                                disabled={zoom <= 0.6}
                                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-white hover:bg-red-500/20 disabled:opacity-30 transition"
                                aria-label="Zoom out"
                            >
                                <ZoomOut size={16} />
                            </button>

                            <span className="text-gray-300 text-xs font-bold w-10 text-center">
                                {Math.round(zoom * 100)}%
                            </span>

                            <button
                                onClick={zoomIn}
                                disabled={zoom >= 1.8}
                                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-white hover:bg-red-500/20 disabled:opacity-30 transition"
                                aria-label="Zoom in"
                            >
                                <ZoomIn size={16} />
                            </button>

                            {/* Download Button */}
                            <a
                                href={rulesPdf}
                                download="KSL_2026_Auction_Rules_Book.pdf"
                                className="inline-flex items-center justify-center gap-2 bg-[#DC0808] hover:bg-red-700 text-white px-3 py-2 rounded-lg text-[10px] sm:text-xs font-black tracking-wide transition-all duration-300 hover:scale-105"
                            >
                                <Download size={15} />
                                DOWNLOAD
                            </a>
                        </div>
                    </div>

                    {/* Compact PDF Display Area */}
                    <div
                        ref={viewerRef}
                        className="bg-[#242424] h-[400px] sm:h-[480px] overflow-auto p-3 flex justify-center items-start"
                    >
                        {pdfError ? (
                            <div className="flex flex-col items-center justify-center text-center py-16 px-4">
                                <FileText
                                    size={42}
                                    className="text-red-400 mb-4"
                                />

                                <h4 className="text-white font-bold text-base">
                                    Unable to load the PDF
                                </h4>

                                <p className="text-gray-400 text-xs mt-2 max-w-md">
                                    Check that the PDF exists at
                                    public/documents/KSL_2026_Auction_Rules_Book.pdf
                                </p>

                                <a
                                    href={rulesPdf}
                                    download="KSL_2026_Auction_Rules_Book.pdf"
                                    className="mt-4 inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition"
                                >
                                    <Download size={15} />
                                    Download Rulebook
                                </a>
                            </div>
                        ) : (
                            <Document
                                file={rulesPdf}
                                onLoadSuccess={onDocumentLoadSuccess}
                                onLoadError={() => setPdfError(true)}
                                loading={
                                    <div className="text-gray-400 py-16 text-xs">
                                        Loading auction rulebook...
                                    </div>
                                }
                            >
                                <Page
                                    pageNumber={pageNumber}
                                    width={pdfWidth}
                                    scale={zoom}
                                    renderTextLayer={true}
                                    renderAnnotationLayer={true}
                                    className="shadow-xl"
                                />
                            </Document>
                        )}
                    </div>

                    {/* Viewer Footer */}
                    <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between gap-2">
                        <p className="text-gray-500 text-[10px] sm:text-xs">
                            Konnagar Super League 2026
                        </p>

                        <p className="text-gray-500 text-[10px] sm:text-xs">
                            Official Auction Rulebook
                        </p>
                    </div>
                </motion.div>

                {/* Closing Announcement */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <div className="inline-flex items-center justify-center gap-2 text-yellow-400 mb-4">
                        <Trophy size={20} />

                        <span className="text-xs font-black uppercase tracking-[0.2em]">
                            The Road to Glory Begins
                        </span>

                        <Trophy size={20} />
                    </div>

                    <h3 className="text-3xl sm:text-5xl font-black text-white uppercase">
                        Let the <span className="text-red-500">Bidding</span>{' '}
                        Begin!
                    </h3>

                    <p className="text-gray-400 mt-4 text-sm">
                        Best of luck to all players and franchises.
                    </p>

                    <p className="text-yellow-400 font-bold text-sm mt-5 tracking-widest uppercase">
                        Regards, KSL Team
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
