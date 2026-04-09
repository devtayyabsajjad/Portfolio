"use client"

import Image from "next/image"
import { ExternalLink, Sparkles } from "lucide-react"

const TimesSquareFeature = () => {
    return (
        <section id="times-square" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 scroll-fade-up">
                        <div className="flex items-start gap-4">
                            <Sparkles className="w-10 h-10 text-cyan-400 flex-shrink-0 mt-1" />
                            <div>
                                <h2 className="text-4xl md:text-5xl font-bold text-white">
                                    Featured on Times Square
                                </h2>
                                <p className="text-gray-500 mt-1">New York City Billboard</p>
                            </div>
                        </div>

                        <a
                            href="https://www.linkedin.com/posts/devtayyabsajjad_timessquare-newyork-excellence-activity-7408887812613353473-cKok?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEF68VIBwMWtkuE9qkrvbg772BGffwDeFC0"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-700 text-gray-300 hover:border-cyan-500/30 hover:text-cyan-400 transition-all duration-300 text-sm"
                        >
                            <span>View on LinkedIn</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                    </div>

                    {/* Bento Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-auto lg:h-[600px] scroll-fade-up">
                        {/* Main Feature - Left */}
                        <div className="lg:col-span-2 relative group overflow-hidden rounded-2xl border border-gray-800/60 bg-[#111111] h-[280px] sm:h-[400px] lg:h-full">
                            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            <Image
                                src="/times-square/8.png"
                                alt="Featured on Times Square Billboard"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                priority
                            />

                            <div className="absolute bottom-0 left-0 p-4 sm:p-6 md:p-8 z-20 w-full">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 backdrop-blur-sm rounded-full border border-emerald-500/30 mb-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wide">Live in NYC</span>
                                </div>
                                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                                    Software Engineer on the Big Screen
                                </h3>
                                <p className="text-gray-400 text-sm max-w-lg">
                                    Featured on Times Square billboard highlighting achievements as a 4x hackathon
                                    winner and global scale startup builder
                                </p>
                            </div>
                        </div>

                        {/* Right Column - Stacked */}
                        <div className="flex flex-col gap-4 h-auto lg:h-full">
                            {/* Top Card */}
                            <div className="flex-1 relative group overflow-hidden rounded-2xl border border-gray-800/60 bg-[#111111] min-h-[180px] sm:min-h-[250px]">
                                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                <Image
                                    src="/times-square/7.png"
                                    alt="Billboard Display"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            {/* Bottom Card */}
                            <div className="flex-1 relative group overflow-hidden rounded-2xl border border-gray-800/60 bg-[#111111] min-h-[180px] sm:min-h-[250px]">
                                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                <Image
                                    src="/times-square/7_1.png"
                                    alt="Times Square Feature"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TimesSquareFeature
