'use client'

import { useState } from 'react'
import { Search, MapPin, ChevronRight, Star } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const popularSearches = [
    'Plumber', 'Electrician', 'Painter', 'Carpenter', 'AC Repair', 'Mechanic'
]

export function HeroSection() {
    const [query, setQuery] = useState('')
    const [location, setLocation] = useState('')

    return (
        <section className="relative min-h-[600px] flex items-center overflow-hidden bg-gradient-hero">
            {/* Background grid pattern */}
            <div
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }}
            />

            {/* Decorative circles */}
            <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-primary-500/20 blur-3xl" />
            <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-accent-400/20 blur-3xl" />

            <div className="container-xl relative z-10 py-20">
                <div className="max-w-3xl mx-auto text-center">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6 animate-fade-in">
                        <Star className="w-3.5 h-3.5 text-accent-400 fill-accent-400" />
                        Trusted by 12,000+ clients across Albania
                    </div>

                    {/* Heading */}
                    <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-5 animate-slide-up">
                        Find Expert Craftsmen{' '}
                        <span className="text-accent-400">Near You</span>
                    </h1>

                    <p className="text-blue-100 text-lg sm:text-xl mb-10 animate-slide-up animation-delay-100 max-w-xl mx-auto">
                        Book verified plumbers, electricians, carpenters and 50+ other skilled professionals. Fast, transparent, and reliable.
                    </p>

                    {/* Search Box */}
                    <div className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col sm:flex-row gap-2 animate-slide-up animation-delay-200 max-w-2xl mx-auto">
                        {/* Service search */}
                        <div className="flex flex-1 items-center gap-2 px-4 py-2 rounded-xl">
                            <Search className="w-5 h-5 text-gray-400 shrink-0" />
                            <input
                                type="text"
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                placeholder="What service do you need?"
                                className="flex-1 text-gray-800 placeholder:text-gray-400 outline-none text-sm bg-transparent"
                            />
                        </div>

                        {/* Divider */}
                        <div className="hidden sm:block w-px bg-gray-200 my-2" />

                        {/* Location */}
                        <div className="flex flex-1 items-center gap-2 px-4 py-2 rounded-xl">
                            <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
                            <input
                                type="text"
                                value={location}
                                onChange={e => setLocation(e.target.value)}
                                placeholder="Your city or area..."
                                className="flex-1 text-gray-800 placeholder:text-gray-400 outline-none text-sm bg-transparent"
                            />
                        </div>

                        <Link
                            href={`/craftsmen?q=${query}&location=${location}`}
                            className="btn-accent btn-lg shrink-0 rounded-xl"
                        >
                            Search <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Popular searches */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mt-5 animate-slide-up animation-delay-300">
                        <span className="text-blue-200 text-sm">Popular:</span>
                        {popularSearches.map(s => (
                            <Link
                                key={s}
                                href={`/craftsmen?q=${s}`}
                                className="text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-3 py-1 transition-colors"
                            >
                                {s}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Floating craftsman images (decorative photo strip) */}
            <div className="hidden xl:flex absolute right-0 top-0 h-full w-80 flex-col gap-3 p-6 overflow-hidden opacity-80">
                {[
                    'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=280&q=80',
                    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=280&q=80',
                    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=280&q=80',
                ].map((src, i) => (
                    <div
                        key={i}
                        className="relative rounded-2xl overflow-hidden flex-1 shadow-2xl border-2 border-white/20"
                        style={{ transform: `translateX(${i % 2 === 0 ? 0 : 16}px)` }}
                    >
                        <Image
                            src={src}
                            alt="Craftsman at work"
                            fill
                            className="object-cover"
                            sizes="280px"
                        />
                    </div>
                ))}
            </div>
        </section>
    )
}
