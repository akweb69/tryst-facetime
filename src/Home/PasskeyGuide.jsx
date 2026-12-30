import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const PasskeyGuide = () => {
    const [activeStep, setActiveStep] = useState(null);
    const [supportOpen, setSupportOpen] = useState(false);

    const handleStepClick = (stepNumber) => {
        setActiveStep((prev) => (prev === stepNumber ? null : stepNumber));
    };

    useEffect(() => {
        if (!supportOpen) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                setSupportOpen(false);
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [supportOpen]);

    return (
        <div
            className="min-h-screen flex flex-col antialiased selection:bg-pink-200 selection:text-navy text-navy overflow-x-hidden relative"
            style={{ background: "linear-gradient(180deg, #fff5f9 0%, #fdf2f7 45%, #fff7fa 100%)" }}
        >
            {/* Decorative Soft Pink Organic Background Blobs */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
                <div className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-pink-200/45 via-rose-200/30 to-transparent blur-3xl" />
                <div className="absolute top-1/3 -left-32 w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-pink-100/60 via-rose-100/30 to-transparent blur-3xl" />
            </div>

            {/* 1. TOP HEADER BAR */}
            <header className="relative z-10 w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    {/* Left: Custom SVG tryst.link Logo */}
                    <Link to="/" className="flex items-center gap-2.5 group focus:outline-none" aria-label="tryst.link home">
                        <svg width="42" height="36" viewBox="0 0 48 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 transition-transform duration-200 group-hover:scale-105">
                            <defs>
                                <linearGradient id="heartLeft" x1="4" y1="6" x2="26" y2="38" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#e11d5a" />
                                    <stop offset="100%" stopColor="#b91c46" />
                                </linearGradient>
                                <linearGradient id="heartRight" x1="22" y1="6" x2="44" y2="38" gradientUnits="userSpaceOnUse">
                                    <stop offset="0%" stopColor="#ff5b8d" />
                                    <stop offset="100%" stopColor="#e11d5a" />
                                </linearGradient>
                            </defs>
                            <path d="M24 38.5C24 38.5 5 26.8 5 14.5C5 8.5 9.6 4 15.2 4C19 4 22.3 6.1 24 9.2C24 9.2 24 38.5 24 38.5Z" fill="url(#heartLeft)" />
                            <path d="M24 38.5C24 38.5 43 26.8 43 14.5C43 8.5 38.4 4 32.8 4C29 4 25.7 6.1 24 9.2C20.2 15.8 20.5 28.5 24 38.5Z" fill="url(#heartRight)" />
                            <path d="M24 9.2C25.7 6.1 29 4 32.8 4C36.8 4 40.3 6.3 41.9 9.8C36.5 9.5 30.2 13.5 24 22.5V9.2Z" fill="#ffffff" fillOpacity="0.16" />
                        </svg>
                        <div className="flex flex-col leading-none">
                            <span className="text-[28px] font-extrabold tracking-tight text-navy leading-[0.9]">tryst</span>
                            <span className="text-[12.5px] font-extrabold text-navy tracking-tight self-end -mt-0.5 pr-0.5">.link</span>
                        </div>
                    </Link>

                    {/* Center: Tagline */}
                    <div className="hidden md:flex items-center gap-2.5 text-[14px] font-semibold text-navy/90 tracking-tight">
                        <span>Simple Steps</span>
                        <span className="text-navy/60">•</span>
                        <span>Secure Access</span>
                        <span className="text-navy/60">•</span>
                        <span>Stay Connected</span>
                    </div>

                    {/* Right: Need Help? Pill Button */}
                    <button
                        type="button"
                        onClick={() => setSupportOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100/90 hover:bg-pink-200/80 border border-pink-200/90 text-crimson font-semibold text-[13.5px] shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
                    >
                        <svg className="w-4 h-4 text-crimson" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                        </svg>
                        <span>Need Help?</span>
                    </button>
                </div>

                {/* Mobile tagline */}
                <div className="flex md:hidden items-center justify-center gap-2 text-[12.5px] font-semibold text-navy/85 mt-3">
                    <span>Simple Steps</span>
                    <span className="text-navy/50">•</span>
                    <span>Secure Access</span>
                    <span className="text-navy/50">•</span>
                    <span>Stay Connected</span>
                </div>
            </header>

            {/* MAIN CONTENT CONTAINER */}
            <main className="relative z-10 w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 flex-1">
                {/* 2. HERO SECTION (2-Column Grid) */}
                <section className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 pt-6 pb-8 lg:pt-8 lg:pb-10">
                    <div className="lg:col-span-7 text-center lg:text-left z-10">
                        <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold text-navy leading-[1.09] tracking-[-0.025em]">
                            Remove Your Tryst<br />
                            Passkey to Access<br />
                            <span className="text-crimson">FaceTime</span>
                        </h1>
                        <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#3a3356] font-medium leading-relaxed max-w-[500px] mx-auto lg:mx-0">
                            Follow the simple steps below to remove the passkey from your Tryst account and get started with FaceTime.
                        </p>
                    </div>

                    {/* Right Column: Tilted Smartphone + Floating tryst.link Card */}
                    <div className="lg:col-span-5 relative flex items-center justify-center pt-4 pb-2 lg:py-0">
                        <div className="relative w-[290px] sm:w-[340px] h-[270px] sm:h-[300px] flex items-center justify-center">
                            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-300/65 via-rose-200/65 to-pink-100/50 scale-105 blur-[1px]" />
                            <div className="absolute w-[230px] h-[230px] rounded-full bg-gradient-to-br from-pink-200/80 to-rose-300/50 -translate-x-4 translate-y-2" />

                            {/* Hand-drawn Style Crimson Arrow Accent */}
                            <svg className="absolute -top-2 right-0 sm:-right-2 w-12 h-12 text-crimson z-20" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M46 12C39 20 33 27 25 36" stroke="#e11d5a" strokeWidth="3" strokeLinecap="round" />
                                <path d="M23 24L24.5 36.5L36.5 34.5" stroke="#e11d5a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                            {/* Slightly Tilted Realistic Dark-Bezel Smartphone Mockup */}
                            <div className="relative z-10 w-[198px] sm:w-[216px] h-[265px] sm:h-[285px] rounded-[34px] bg-gradient-to-b from-[#2f2b3a] via-[#1c1926] to-[#12101a] p-[8px] shadow-hero-phone transform rotate-[13deg] translate-y-2 border border-white/15">
                                <div className="w-full h-full rounded-[26px] bg-gradient-to-b from-[#242030] via-[#171420] to-[#0f0d15] flex flex-col items-center justify-center relative overflow-hidden">
                                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-xl pointer-events-none" />
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[82px] h-[18px] bg-[#0f0d15] rounded-b-[12px] flex items-center justify-center gap-1.5">
                                        <div className="w-8 h-[3.5px] rounded-full bg-[#2c2838]" />
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#1f2937]" />
                                    </div>
                                    <div className="w-[82px] h-[82px] sm:w-[88px] sm:h-[88px] rounded-[22px] bg-gradient-to-b from-[#34eb61] to-[#12b83a] flex items-center justify-center shadow-[0_10px_25px_rgba(34,197,94,0.45)] mb-3.5">
                                        <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M15 8v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2zm2.2 2.4l3.3-2.2A1 1 0 0 1 22 9v6a1 1 0 0 1-1.5.8l-3.3-2.2v-3.2z" />
                                        </svg>
                                    </div>
                                    <span className="text-white/95 font-semibold text-[16px] tracking-tight">FaceTime</span>
                                </div>
                            </div>

                            {/* Overlapping Floating White Rounded-Square tryst.link App Icon Card */}
                            <div className="absolute bottom-3 right-2 sm:right-3 z-20 w-[108px] sm:w-[116px] h-[108px] sm:h-[116px] rounded-[28px] bg-white shadow-float-badge border border-pink-100/90 flex flex-col items-center justify-center p-2 transform rotate-[10deg]">
                                <svg width="42" height="36" viewBox="0 0 48 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-1">
                                    <path d="M24 38.5C24 38.5 5 26.8 5 14.5C5 8.5 9.6 4 15.2 4C19 4 22.3 6.1 24 9.2Z" fill="#e11d5a" />
                                    <path d="M24 38.5C24 38.5 43 26.8 43 14.5C43 8.5 38.4 4 32.8 4C29 4 25.7 6.1 24 9.2C20.2 15.8 20.5 28.5 24 38.5Z" fill="#ff477e" />
                                </svg>
                                <div className="flex flex-col leading-none items-end">
                                    <span className="text-[22px] font-extrabold text-navy tracking-tight leading-[0.88]">tryst</span>
                                    <span className="text-[10px] font-extrabold text-navy tracking-tight -mt-0.5">.link</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. MAIN CARD: STEP-BY-STEP GUIDE */}
                <section className="relative bg-white/95 rounded-[28px] border border-pink-200/75 shadow-card pt-10 pb-8 px-4 sm:px-6 lg:px-7 mt-2">
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20">
                        <div className="px-7 sm:px-9 py-2 rounded-full bg-gradient-to-r from-[#e11d5a] via-[#d91b5c] to-[#be185d] text-white font-bold text-[17px] sm:text-[19px] tracking-tight shadow-[0_8px_20px_-4px_rgba(225,29,90,0.48)] whitespace-nowrap">
                            Step-by-Step Guide
                        </div>
                    </div>

                    <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 items-stretch">
                        {/* STEP 1 */}
                        <div
                            onClick={() => handleStepClick(1)}
                            className={`step-card relative flex flex-col items-center text-center px-3 sm:px-4 py-4 rounded-2xl cursor-pointer lg:border-r lg:border-pink-100/90 ${
                                activeStep === 1 ? "active-step" : ""
                            }`}
                        >
                            <div className="w-9 h-9 rounded-full bg-gradient-to-b from-[#e11d5a] to-[#c4144c] text-white font-bold text-[16px] flex items-center justify-center shadow-[0_4px_10px_rgba(225,29,90,0.35)] mb-3">
                                1
                            </div>
                            <h2 className="text-[17px] font-extrabold text-navy leading-snug">
                                Open Your<br />Tryst Account
                            </h2>
                            <p className="mt-2 text-[13px] text-slate-600 leading-relaxed min-h-[54px] max-w-[230px]">
                                Log in to your Tryst account and go to “Manage 2-step login.”
                            </p>

                            <div className="mt-4 w-full max-w-[228px] rounded-[26px] bg-[#16131c] p-[5px] shadow-phone border border-slate-700/60 select-none">
                                <div className="w-full h-[338px] rounded-[21px] bg-[#1f1b24] flex flex-col overflow-hidden text-left">
                                    <div className="px-3.5 py-2.5 bg-[#19161f] flex items-center justify-between border-b border-white/5">
                                        <div className="flex items-center gap-1.5">
                                            <svg width="16" height="14" viewBox="0 0 48 42" fill="none">
                                                <path d="M24 38.5C24 38.5 5 26.8 5 14.5C5 8.5 9.6 4 15.2 4C19 4 22.3 6.1 24 9.2Z" fill="#e11d5a" />
                                                <path d="M24 38.5C24 38.5 43 26.8 43 14.5C43 8.5 38.4 4 32.8 4C29 4 25.7 6.1 24 9.2C20.2 15.8 20.5 28.5 24 38.5Z" fill="#ff477e" />
                                            </svg>
                                            <div className="flex flex-col leading-none">
                                                <span className="text-white font-bold text-[12px] tracking-tight">tryst</span>
                                                <span className="text-white/70 font-semibold text-[6px] self-end -mt-0.5">.link</span>
                                            </div>
                                        </div>
                                        <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                        </svg>
                                    </div>

                                    <div className="flex-1 px-3 py-2 text-[9.5px] text-slate-200 space-y-1.5 overflow-hidden">
                                        <div className="pl-4 text-slate-300">Transactions</div>
                                        <div className="pl-4 text-slate-300">Offers &amp; receipts</div>
                                        <div className="pl-4 text-slate-300">Add credits</div>

                                        <div className="flex items-center gap-1.5 pt-1 text-white font-semibold">
                                            <span className="text-[10px]">★</span>
                                            <span>Favourites</span>
                                        </div>

                                        <div className="flex items-center gap-1.5 pt-0.5 text-white font-semibold">
                                            <svg className="w-3 h-3 text-slate-200" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z" />
                                            </svg>
                                            <span>Account</span>
                                        </div>
                                        <div className="pl-4 space-y-1 text-[9px] text-slate-300">
                                            <div>Email</div>
                                            <div>Password</div>
                                            <div
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleStepClick(2);
                                                }}
                                                title="Click to go to Step 2"
                                                className="-ml-1.5 px-1.5 py-0.5 rounded border-[1.5px] border-[#e11d5a] bg-[#e11d5a]/15 text-white font-semibold shadow-[0_0_8px_rgba(225,29,90,0.45)] cursor-pointer hover:bg-[#e11d5a]/25 transition"
                                            >
                                                Manage 2-step login
                                            </div>
                                            <div>Notification setting</div>
                                            <div>Desc account</div>
                                        </div>

                                        <div className="flex items-center gap-1.5 pt-1 text-white font-semibold">
                                            <span className="w-3 h-3 rounded-full bg-slate-200 text-[#1f1b24] text-[8px] font-extrabold flex items-center justify-center">?</span>
                                            <span>Help &amp; Support</span>
                                        </div>
                                        <div className="pl-4 space-y-0.5 text-[8.5px] text-slate-400">
                                            <div>Knowledge Base</div>
                                            <div>Contact Tryst Support</div>
                                        </div>
                                    </div>

                                    <div className="bg-[#14111a] border-t border-white/10 px-2 py-1.5 grid grid-cols-5 text-center text-[6.5px] text-slate-400">
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
                                            <span>Dashboard</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-7 2-7 4v1h14v-1c0-2-3-4-7-4z" /></svg>
                                            <span>Profile</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z" /></svg>
                                            <span>Photos</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg>
                                            <span>Tours</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5 text-white">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
                                            <span>More</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="hidden lg:flex absolute -right-4 top-[62%] -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-gradient-to-br from-[#e11d5a] to-[#be185d] text-white items-center justify-center shadow-[0_4px_12px_rgba(225,29,90,0.45)] ring-4 ring-white pointer-events-none">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                            </div>
                        </div>

                        {/* STEP 2 */}
                        <div
                            onClick={() => handleStepClick(2)}
                            className={`step-card relative flex flex-col items-center text-center px-3 sm:px-4 py-4 rounded-2xl cursor-pointer lg:border-r lg:border-pink-100/90 ${
                                activeStep === 2 ? "active-step" : ""
                            }`}
                        >
                            <div className="w-9 h-9 rounded-full bg-gradient-to-b from-[#e11d5a] to-[#c4144c] text-white font-bold text-[16px] flex items-center justify-center shadow-[0_4px_10px_rgba(225,29,90,0.35)] mb-3">
                                2
                            </div>
                            <h2 className="text-[17px] font-extrabold text-navy leading-snug">
                                Go to Security<br />Settings
                            </h2>
                            <p className="mt-2 text-[13px] text-slate-600 leading-relaxed min-h-[54px] max-w-[230px]">
                                Click on the “Remove” button next to your current passkey.
                            </p>

                            <div className="mt-4 w-full max-w-[228px] rounded-[26px] bg-[#16131c] p-[5px] shadow-phone border border-slate-700/60 select-none">
                                <div className="w-full h-[338px] rounded-[21px] bg-white flex flex-col overflow-hidden text-left">
                                    <div className="px-3.5 py-2.5 bg-[#19161f] flex items-center justify-between">
                                        <div className="flex items-center gap-1.5">
                                            <svg width="16" height="14" viewBox="0 0 48 42" fill="none">
                                                <path d="M24 38.5C24 38.5 5 26.8 5 14.5C5 8.5 9.6 4 15.2 4C19 4 22.3 6.1 24 9.2Z" fill="#e11d5a" />
                                                <path d="M24 38.5C24 38.5 43 26.8 43 14.5C43 8.5 38.4 4 32.8 4C29 4 25.7 6.1 24 9.2C20.2 15.8 20.5 28.5 24 38.5Z" fill="#ff477e" />
                                            </svg>
                                            <div className="flex flex-col leading-none">
                                                <span className="text-white font-bold text-[12px] tracking-tight">tryst</span>
                                                <span className="text-white/70 font-semibold text-[6px] self-end -mt-0.5">.link</span>
                                            </div>
                                        </div>
                                        <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                        </svg>
                                    </div>

                                    <div className="flex-1 px-4 py-5 flex flex-col justify-start">
                                        <div className="mb-2.5">
                                            <svg className="w-9 h-9 text-navy" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
                                                <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
                                                <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
                                                <path d="M2 12a10 10 0 0 1 18-6" />
                                                <path d="M2 16h.01" />
                                                <path d="M21.8 16c.2-2 .131-5.354 0-6" />
                                                <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
                                                <path d="M8.65 22c.21-.66.45-1.32.57-2" />
                                                <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
                                            </svg>
                                        </div>

                                        <h3 className="text-[12.5px] font-bold text-navy leading-tight">
                                            Security key / passkey
                                        </h3>
                                        <p className="mt-1.5 text-[9px] text-slate-500 leading-relaxed">
                                            Use the login credentials for your device (such as a fingerprint, face, or PIN).
                                        </p>

                                        <div className="relative mt-5">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleStepClick(3);
                                                }}
                                                className="w-full py-2.5 px-3 rounded-lg bg-gradient-to-r from-[#e11d5a] to-[#d91b5c] hover:brightness-105 text-white font-semibold text-[10px] leading-tight text-center shadow-[0_6px_14px_rgba(225,29,90,0.35)] transition cursor-pointer"
                                            >
                                                Remove security key /<br />passkey
                                            </button>
                                            <svg className="cursor-nudge absolute -bottom-4 right-1 w-8 h-8 drop-shadow-md pointer-events-none" viewBox="0 0 32 32" fill="none">
                                                <path d="M7 5L24 14.5L16.5 17.5L13.5 25L7 5Z" fill="#e11d5a" stroke="#ffffff" strokeWidth="2.2" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>

                                    <div className="bg-[#14111a] border-t border-white/10 px-2 py-1.5 grid grid-cols-5 text-center text-[6.5px] text-slate-400">
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
                                            <span>Dashboard</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-7 2-7 4v1h14v-1c0-2-3-4-7-4z" /></svg>
                                            <span>Profile</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z" /></svg>
                                            <span>Photos</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg>
                                            <span>Tours</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                                            <span>Menu</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="hidden lg:flex absolute -right-4 top-[62%] -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-gradient-to-br from-[#e11d5a] to-[#be185d] text-white items-center justify-center shadow-[0_4px_12px_rgba(225,29,90,0.45)] ring-4 ring-white pointer-events-none">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                            </div>
                        </div>

                        {/* STEP 3 */}
                        <div
                            onClick={() => handleStepClick(3)}
                            className={`step-card relative flex flex-col items-center text-center px-3 sm:px-4 py-4 rounded-2xl cursor-pointer lg:border-r lg:border-pink-100/90 ${
                                activeStep === 3 ? "active-step" : ""
                            }`}
                        >
                            <div className="w-9 h-9 rounded-full bg-gradient-to-b from-[#e11d5a] to-[#c4144c] text-white font-bold text-[16px] flex items-center justify-center shadow-[0_4px_10px_rgba(225,29,90,0.35)] mb-3">
                                3
                            </div>
                            <h2 className="text-[17px] font-extrabold text-navy leading-snug">
                                Confirm the<br />Change
                            </h2>
                            <p className="mt-2 text-[13px] text-slate-600 leading-relaxed min-h-[54px] max-w-[230px]">
                                Confirm the removal and save the changes.
                            </p>

                            <div className="mt-4 w-full max-w-[228px] rounded-[26px] bg-[#16131c] p-[5px] shadow-phone border border-slate-700/60 select-none">
                                <div className="w-full h-[338px] rounded-[21px] bg-white flex flex-col overflow-hidden text-center">
                                    <div className="px-3.5 py-2.5 bg-[#19161f] flex items-center justify-between">
                                        <svg className="w-3.5 h-3.5 text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M19 12H5M12 19l-7-7 7-7" />
                                        </svg>
                                        <div className="w-3.5" />
                                    </div>

                                    <div className="flex-1 px-4 py-6 flex flex-col items-center justify-start">
                                        <div className="mb-3">
                                            <svg className="w-11 h-11 drop-shadow-sm" viewBox="0 0 48 48" fill="none">
                                                <path d="M21.4 7.5C22.5 5.5 25.5 5.5 26.6 7.5L43.2 37.5C44.3 39.5 42.9 42 40.6 42H7.4C5.1 42 3.7 39.5 4.8 37.5L21.4 7.5Z" fill="#facc15" />
                                                <rect x="22" y="18" width="4" height="12" rx="2" fill="#19123b" />
                                                <circle cx="24" cy="35" r="2.2" fill="#19123b" />
                                            </svg>
                                        </div>

                                        <h3 className="text-[12px] font-bold text-navy leading-snug">
                                            Remove security key /<br />passkey?
                                        </h3>
                                        <p className="mt-2 text-[9.5px] text-slate-500 leading-relaxed">
                                            Are you sure you want to remove your passkey?
                                        </p>

                                        <div className="relative w-full grid grid-cols-2 gap-2 mt-5">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleStepClick(2);
                                                }}
                                                className="py-2 rounded-lg bg-white border border-slate-200 text-navy font-semibold text-[10.5px] shadow-sm hover:bg-slate-50 transition cursor-pointer"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleStepClick(4);
                                                }}
                                                className="py-2 rounded-lg bg-gradient-to-r from-[#e11d5a] to-[#d91b5c] text-white font-semibold text-[10.5px] shadow-[0_5px_12px_rgba(225,29,90,0.35)] hover:brightness-105 transition cursor-pointer"
                                            >
                                                Remove
                                            </button>
                                            <svg className="cursor-nudge absolute -bottom-5 -right-1 w-8 h-8 drop-shadow-md pointer-events-none" viewBox="0 0 32 32" fill="none">
                                                <path d="M7 5L24 14.5L16.5 17.5L13.5 25L7 5Z" fill="#e11d5a" stroke="#ffffff" strokeWidth="2.2" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>

                                    <div className="bg-[#14111a] border-t border-white/10 px-2 py-1.5 grid grid-cols-5 text-center text-[6.5px] text-slate-400">
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
                                            <span>Dashboard</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-7 2-7 4v1h14v-1c0-2-3-4-7-4z" /></svg>
                                            <span>Profile</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z" /></svg>
                                            <span>Photos</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg>
                                            <span>Tours</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                                            <span>Menu</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="hidden lg:flex absolute -right-4 top-[62%] -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-gradient-to-br from-[#e11d5a] to-[#be185d] text-white items-center justify-center shadow-[0_4px_12px_rgba(225,29,90,0.45)] ring-4 ring-white pointer-events-none">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                            </div>
                        </div>

                        {/* STEP 4 */}
                        <div
                            onClick={() => handleStepClick(4)}
                            className={`step-card relative flex flex-col items-center text-center px-3 sm:px-4 py-4 rounded-2xl cursor-pointer ${
                                activeStep === 4 ? "active-step" : ""
                            }`}
                        >
                            <div className="w-9 h-9 rounded-full bg-gradient-to-b from-[#e11d5a] to-[#c4144c] text-white font-bold text-[16px] flex items-center justify-center shadow-[0_4px_10px_rgba(225,29,90,0.35)] mb-3">
                                4
                            </div>
                            <h2 className="text-[17px] font-extrabold text-navy leading-snug">
                                You’re All Set!<br />
                                <span className="invisible select-none">Spacer</span>
                            </h2>
                            <p className="mt-2 text-[13px] text-slate-600 leading-relaxed min-h-[54px] max-w-[230px]">
                                Your passkey is removed, and you can now access FaceTime.
                            </p>

                            <div className="mt-4 w-full max-w-[228px] rounded-[26px] bg-[#16131c] p-[5px] shadow-phone border border-slate-700/60 select-none">
                                <div className="w-full h-[338px] rounded-[21px] bg-white flex flex-col overflow-hidden text-center">
                                    <div className="px-3.5 py-2.5 bg-[#19161f] flex items-center justify-between">
                                        <svg className="w-3.5 h-3.5 text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M19 12H5M12 19l-7-7 7-7" />
                                        </svg>
                                        <div className="w-3.5" />
                                    </div>

                                    <div className="flex-1 px-4 py-6 flex flex-col items-center justify-center">
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#22c55e] to-[#16a34a] flex items-center justify-center shadow-[0_8px_18px_rgba(34,197,94,0.35)] mb-3.5">
                                            <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 6L9 17l-5-5" />
                                            </svg>
                                        </div>

                                        <h3 className="text-[13.5px] font-extrabold text-navy leading-snug">
                                            Passkey Removed<br />Successfully!
                                        </h3>

                                        <svg className="w-28 h-24 mt-2" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="28" cy="36" r="3" fill="#e11d5a" />
                                            <circle cx="92" cy="34" r="3" fill="#22c55e" />
                                            <circle cx="62" cy="14" r="2.8" fill="#facc15" />
                                            <circle cx="84" cy="70" r="2.6" fill="#3b82f6" />
                                            <circle cx="34" cy="74" r="2.6" fill="#f97316" />
                                            <rect x="42" y="20" width="7" height="3" rx="1.5" transform="rotate(-35 42 20)" fill="#3b82f6" />
                                            <rect x="75" y="18" width="7" height="3" rx="1.5" transform="rotate(30 75 18)" fill="#e11d5a" />
                                            <rect x="92" y="52" width="7" height="3" rx="1.5" transform="rotate(15 92 52)" fill="#facc15" />
                                            <rect x="20" y="54" width="7" height="3" rx="1.5" transform="rotate(-20 20 54)" fill="#22c55e" />
                                            <path d="M52 26C54 21 59 22 57 16" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />
                                            <path d="M74 40C79 38 80 33 86 35" stroke="#a855f7" strokeWidth="2.4" strokeLinecap="round" />
                                            <path d="M36 48C32 45 29 49 25 46" stroke="#e11d5a" strokeWidth="2.2" strokeLinecap="round" />
                                            <path d="M44 76L56 42L78 64L44 76Z" fill="#6366f1" />
                                            <path d="M51 56L68 72L61 74L48 62L51 56Z" fill="#facc15" />
                                            <path d="M55 45L75 65L71 67L53 49L55 45Z" fill="#e11d5a" />
                                            <ellipse cx="67" cy="53" rx="4.5" ry="13.5" transform="rotate(-45 67 53)" fill="#312e81" />
                                        </svg>
                                    </div>

                                    <div className="bg-[#14111a] border-t border-white/10 px-2 py-1.5 grid grid-cols-5 text-center text-[6.5px] text-slate-400">
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
                                            <span>Dashboard</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-7 2-7 4v1h14v-1c0-2-3-4-7-4z" /></svg>
                                            <span>Profile</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z" /></svg>
                                            <span>Photos</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" /></svg>
                                            <span>Tours</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-0.5">
                                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                                            <span>Menu</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. BOTTOM 2-COLUMN INFO CARDS */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-6 mb-10">
                    {/* Left Card: Important Note */}
                    <div className="lg:col-span-5 bg-gradient-to-br from-[#fff5f8] to-[#ffffff] rounded-2xl border border-pink-200/80 shadow-card p-6 flex items-start gap-4">
                        <div className="shrink-0 mt-0.5">
                            <svg className="w-14 h-16 drop-shadow-[0_6px_12px_rgba(225,29,90,0.28)]" viewBox="0 0 56 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                    <linearGradient id="shieldGrad" x1="6" y1="4" x2="50" y2="60" gradientUnits="userSpaceOnUse">
                                        <stop offset="0%" stopColor="#f43f5e" />
                                        <stop offset="100%" stopColor="#be123c" />
                                    </linearGradient>
                                </defs>
                                <path d="M28 3L6 12V29C6 44.5 15.5 56.5 28 61C40.5 56.5 50 44.5 50 29V12L28 3Z" fill="url(#shieldGrad)" />
                                <rect x="19" y="29" width="18" height="14" rx="3" fill="#ffffff" />
                                <path d="M23 29V24C23 21.2 25.2 19 28 19C30.8 19 33 21.2 33 24V29" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
                                <circle cx="28" cy="35.5" r="2" fill="#e11d5a" />
                                <path d="M28 36.5V39" stroke="#e11d5a" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-[19px] font-extrabold text-crimson tracking-tight">Important Note</h3>
                            <p className="mt-2 text-[13.5px] text-slate-600 leading-relaxed">
                                Once you remove the passkey, you will be able to join video calls using your email and password instead of the passkey. This process is quick, simple and keeps your account secure.
                            </p>
                        </div>
                    </div>

                    {/* Right Card: Now You're Ready! */}
                    <div className="lg:col-span-7 relative bg-gradient-to-br from-[#f2fdf6] via-[#f7fef9] to-[#ffffff] rounded-2xl border border-emerald-200/80 shadow-card p-6 flex flex-col sm:flex-row items-center justify-between gap-5 overflow-visible">
                        <svg className="hidden sm:block absolute -top-5 right-6 w-12 h-9 text-emerald-500 pointer-events-none" viewBox="0 0 48 36" fill="none">
                            <path d="M8 26L4 12" stroke="#22c55e" strokeWidth="3.2" strokeLinecap="round" />
                            <path d="M22 22L28 6" stroke="#22c55e" strokeWidth="3.2" strokeLinecap="round" />
                            <path d="M34 28L44 18" stroke="#22c55e" strokeWidth="3.2" strokeLinecap="round" />
                        </svg>

                        <div className="flex-1 text-center sm:text-left">
                            <div className="inline-flex items-center gap-2.5">
                                <span className="w-8 h-8 rounded-full bg-gradient-to-b from-[#22c55e] to-[#16a34a] text-white flex items-center justify-center shadow-[0_4px_10px_rgba(34,197,94,0.35)] shrink-0">
                                    <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                </span>
                                <h3 className="text-[20px] font-extrabold text-[#16a34a] tracking-tight">Now You’re Ready!</h3>
                            </div>
                            <p className="mt-2.5 text-[13.5px] text-slate-600 leading-relaxed max-w-[340px] mx-auto sm:mx-0">
                                You can easily access FaceTime from your Tryst account. If you face any issues, our support team is here to help.
                            </p>
                            <button
                                type="button"
                                onClick={() => setSupportOpen(true)}
                                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:brightness-105 text-white font-semibold text-[13.5px] shadow-[0_8px_18px_-4px_rgba(22,163,74,0.45)] transition-all duration-200 active:scale-95 cursor-pointer"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                                </svg>
                                <span>Contact Support →</span>
                            </button>
                        </div>

                        <div className="shrink-0 w-[210px] sm:w-[225px]">
                            <svg viewBox="0 0 260 175" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto drop-shadow-[0_14px_22px_rgba(25,18,59,0.16)]">
                                <defs>
                                    <linearGradient id="laptopScreen" x1="55" y1="25" x2="220" y2="128" gradientUnits="userSpaceOnUse">
                                        <stop offset="0%" stopColor="#38bdf8" />
                                        <stop offset="55%" stopColor="#60a5fa" />
                                        <stop offset="100%" stopColor="#2563eb" />
                                    </linearGradient>
                                    <linearGradient id="laptopBase" x1="12" y1="120" x2="232" y2="162" gradientUnits="userSpaceOnUse">
                                        <stop offset="0%" stopColor="#e2e8f0" />
                                        <stop offset="50%" stopColor="#cbd5e1" />
                                        <stop offset="100%" stopColor="#94a3b8" />
                                    </linearGradient>
                                </defs>
                                <path d="M58 18L228 32C233 32.5 236 36.5 235 41.5L221 130C220.2 134.5 216.2 137.5 211.5 137L48 122C43.5 121.5 40.5 117.5 41.2 113L50 25C50.6 20.5 54 17.6 58 18Z" fill="#1e293b" />
                                <path d="M62 25L223 38L211 128L53 114L62 25Z" fill="url(#laptopScreen)" />
                                <g transform="translate(115, 53) rotate(5)">
                                    <rect width="42" height="42" rx="11" fill="#22c55e" />
                                    <path d="M25 16v10a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V16a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2zm2 2.2l4-2.5a1 1 0 0 1 1.5.85v6.9a1 1 0 0 1-1.5.85l-4-2.5v-3.6z" fill="#ffffff" />
                                </g>
                                <g transform="translate(174, 88) rotate(5)">
                                    <rect width="34" height="28" rx="4" fill="#fef3c7" stroke="#ffffff" strokeWidth="1.5" />
                                    <circle cx="17" cy="11" r="5" fill="#d97706" />
                                    <path d="M9 26C9 21 12.5 18.5 17 18.5C21.5 18.5 25 21 25 26" fill="#1e293b" />
                                    <path d="M12 10C12 7 14 5.5 17 5.5C20 5.5 22 7 22 10C22 10 20.5 8.5 17 8.5C13.5 8.5 12 10 12 10Z" fill="#451a03" />
                                </g>
                                <path d="M46 121L216 136L172 158C168 160 163 160.5 158 160L18 142C12 141 11 135 16 132L46 121Z" fill="url(#laptopBase)" />
                                <path d="M52 126L194 139L173 149L34 134L52 126Z" fill="#64748b" fillOpacity="0.45" />
                                <path d="M88 144L124 148L116 153L80 148L88 144Z" fill="#94a3b8" fillOpacity="0.7" />
                                <path d="M15 141L158 160C163 160.5 168 160 172 158L216 136V140L172 162C168 164 163 164.5 158 164L16 145C13 144.5 13 142 15 141Z" fill="#64748b" />
                            </svg>
                        </div>
                    </div>
                </section>
            </main>

            {/* 5. FOOTER */}
            <footer className="relative z-10 w-full mt-auto overflow-hidden pt-10 pb-8 bg-gradient-to-r from-[#fde4ef] via-[#fbd2e4] to-[#f9bdd8]">
                <svg className="absolute top-0 left-0 w-full h-10 sm:h-14 text-[#fff7fa]" viewBox="0 0 1440 100" preserveAspectRatio="none" fill="currentColor">
                    <path d="M0,45 C320,105 640,-10 960,55 C1180,95 1340,35 1440,20 L1440,0 L0,0 Z" />
                </svg>
                <svg className="absolute bottom-0 right-0 w-full h-24 text-[#f472b6]/20 pointer-events-none" viewBox="0 0 1440 120" preserveAspectRatio="none" fill="currentColor">
                    <path d="M0,90 C400,120 880,10 1440,65 L1440,120 L0,120 Z" />
                </svg>

                <div className="relative z-10 max-w-[1180px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 pt-2">
                    <div className="flex items-center gap-2.5">
                        <svg width="46" height="40" viewBox="0 0 48 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M24 38.5C24 38.5 5 26.8 5 14.5C5 8.5 9.6 4 15.2 4C19 4 22.3 6.1 24 9.2Z" fill="#e11d5a" />
                            <path d="M24 38.5C24 38.5 43 26.8 43 14.5C43 8.5 38.4 4 32.8 4C29 4 25.7 6.1 24 9.2C20.2 15.8 20.5 28.5 24 38.5Z" fill="#ff477e" />
                        </svg>
                        <div className="flex flex-col leading-none">
                            <span className="text-[32px] font-extrabold tracking-tight text-navy leading-[0.88]">tryst</span>
                            <span className="text-[14px] font-extrabold text-navy tracking-tight self-end -mt-0.5">.link</span>
                        </div>
                    </div>

                    <div className="hidden sm:block w-[1.5px] h-11 bg-crimson/45 rounded-full" />

                    <div className="text-center sm:text-left leading-snug">
                        <p className="text-[17px] font-semibold text-navy">All the best,</p>
                        <p className="text-[17px] font-bold text-navy flex items-center justify-center sm:justify-start gap-1.5">
                            <span>The Tryst Team</span>
                            <span className="text-crimson text-[18px]" aria-label="heart">❤️</span>
                        </p>
                    </div>
                </div>
            </footer>

            {/* SUPPORT MODAL */}
            {supportOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-navy/45 backdrop-blur-sm p-4"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setSupportOpen(false);
                    }}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="supportModalTitle"
                >
                    <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-pink-100 p-6 sm:p-7">
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-2xl bg-pink-100 text-crimson flex items-center justify-center">
                                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                                        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 id="supportModalTitle" className="text-[19px] font-extrabold text-navy">Tryst Support</h3>
                                    <p className="text-[13px] text-slate-500">We’re here to help you get connected.</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSupportOpen(false)}
                                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition cursor-pointer"
                                aria-label="Close modal"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M18 6L6 18M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="mt-5 space-y-3 text-[13.5px] text-slate-600">
                            <p>Having trouble removing your passkey or accessing FaceTime? Reach out to our support team anytime:</p>
                            <div className="p-3.5 rounded-2xl bg-pink-50/80 border border-pink-100 flex items-center justify-between">
                                <div>
                                    <div className="text-[11.5px] font-semibold uppercase tracking-wider text-crimson">Support Email</div>
                                    <div className="font-bold text-navy">support@tryst.link</div>
                                </div>
                                <span className="px-2.5 py-1 rounded-full bg-white text-emerald-600 text-[11.5px] font-bold border border-emerald-100">24/7 Active</span>
                            </div>
                        </div>

                        <div className="mt-6 flex items-center justify-end gap-2.5">
                            <button
                                type="button"
                                onClick={() => setSupportOpen(false)}
                                className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-navy font-semibold text-[13.5px] transition cursor-pointer"
                            >
                                Close
                            </button>
                            <button
                                type="button"
                                onClick={() => setSupportOpen(false)}
                                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#e11d5a] to-[#be185d] hover:brightness-105 text-white font-semibold text-[13.5px] shadow-md transition cursor-pointer"
                            >
                                Got It
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PasskeyGuide;
