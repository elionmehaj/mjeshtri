'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    Search, Bell, MessageSquare, ChevronDown, Menu, X,
    User, LogOut, LayoutDashboard, Heart, Wrench, Zap,
    Paintbrush, Hammer, Droplets, Car, Wind
} from 'lucide-react'

const categories = [
    { name: 'Plumbing', slug: 'plumbing', icon: Droplets },
    { name: 'Electrical', slug: 'electrical', icon: Zap },
    { name: 'Carpentry', slug: 'carpentry', icon: Hammer },
    { name: 'Painting', slug: 'painting', icon: Paintbrush },
    { name: 'Mechanics', slug: 'mechanics', icon: Car },
    { name: 'HVAC', slug: 'hvac', icon: Wind },
    { name: 'General Repair', slug: 'repair', icon: Wrench },
]

// Mock auth state — will be replaced with NextAuth session
const mockUser = null // set to object to test logged-in state

export function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [catOpen, setCatOpen] = useState(false)
    const [profileOpen, setProfileOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [searchValue, setSearchValue] = useState('')
    const pathname = usePathname()
    const catRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 10)
        window.addEventListener('scroll', handler, { passive: true })
        return () => window.removeEventListener('scroll', handler)
    }, [])

    // Close menus when route changes
    useEffect(() => {
        setMobileOpen(false)
        setCatOpen(false)
        setProfileOpen(false)
    }, [pathname])

    // Click outside to close category dropdown
    useEffect(() => {
        function onClick(e: MouseEvent) {
            if (catRef.current && !catRef.current.contains(e.target as Node)) {
                setCatOpen(false)
            }
        }
        document.addEventListener('mousedown', onClick)
        return () => document.removeEventListener('mousedown', onClick)
    }, [])

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
                    : 'bg-white border-b border-gray-100'
                    }`}
            >
                <div className="container-xl">
                    <div className="flex items-center h-16 gap-3">

                        {/* ── Logo ── */}
                        <Link href="/" className="flex items-center gap-2 shrink-0 mr-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center">
                                <Wrench className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-heading font-bold text-xl text-gray-900">
                                Mjesh<span className="gradient-text">tri</span>
                            </span>
                        </Link>

                        {/* ── Search Bar (desktop) ── */}
                        <div className="hidden md:flex flex-1 max-w-md relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                value={searchValue}
                                onChange={e => setSearchValue(e.target.value)}
                                placeholder="Search services or craftsmen..."
                                className="input pl-9 pr-4 py-2 text-sm rounded-xl"
                            />
                        </div>

                        {/* ── Nav Links (desktop) ── */}
                        <nav className="hidden lg:flex items-center gap-1 ml-2">
                            {/* Categories Dropdown */}
                            <div className="relative" ref={catRef}>
                                <button
                                    onClick={() => setCatOpen(v => !v)}
                                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${catOpen ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                        }`}
                                >
                                    Services <ChevronDown className={`w-4 h-4 transition-transform ${catOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {catOpen && (
                                    <div className="absolute top-full left-0 mt-2 w-64 card shadow-hover z-50 animate-slide-down p-2">
                                        {categories.map(cat => (
                                            <Link
                                                key={cat.slug}
                                                href={`/services/${cat.slug}`}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors group"
                                            >
                                                <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                                                    <cat.icon className="w-4 h-4 text-primary-600" />
                                                </div>
                                                <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{cat.name}</span>
                                            </Link>
                                        ))}
                                        <div className="mx-3 my-1 border-t border-gray-100" />
                                        <Link
                                            href="/services"
                                            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-primary-600 hover:text-primary-700"
                                        >
                                            View all services →
                                        </Link>
                                    </div>
                                )}
                            </div>

                            <Link
                                href="/craftsmen"
                                className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                            >
                                Find Craftsmen
                            </Link>
                            <Link
                                href="/become-craftsman"
                                className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                            >
                                Become a Craftsman
                            </Link>
                        </nav>

                        <div className="flex-1" />

                        {/* ── Right Side Actions ── */}
                        {mockUser ? (
                            /* Logged-in state */
                            <div className="hidden md:flex items-center gap-2">
                                <button className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
                                    <Bell className="w-5 h-5" />
                                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                                </button>
                                <Link href="/messages" className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
                                    <MessageSquare className="w-5 h-5" />
                                    <span className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full" />
                                </Link>
                                <div className="relative">
                                    <button
                                        onClick={() => setProfileOpen(v => !v)}
                                        className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 transition-colors"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-semibold">
                                            A
                                        </div>
                                        <ChevronDown className="w-4 h-4 text-gray-500" />
                                    </button>
                                    {profileOpen && (
                                        <div className="absolute top-full right-0 mt-2 w-52 card shadow-hover z-50 animate-slide-down p-2">
                                            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-sm text-gray-700">
                                                <LayoutDashboard className="w-4 h-4" /> Dashboard
                                            </Link>
                                            <Link href="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-sm text-gray-700">
                                                <User className="w-4 h-4" /> Profile
                                            </Link>
                                            <Link href="/favorites" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 text-sm text-gray-700">
                                                <Heart className="w-4 h-4" /> Favorites
                                            </Link>
                                            <div className="mx-3 my-1 border-t border-gray-100" />
                                            <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg hover:bg-red-50 text-sm text-red-600">
                                                <LogOut className="w-4 h-4" /> Sign out
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            /* Guest state */
                            <div className="hidden md:flex items-center gap-2">
                                <Link href="/auth/login" className="btn-ghost text-sm px-4 py-2">
                                    Log in
                                </Link>
                                <Link href="/auth/register" className="btn-primary text-sm px-4 py-2">
                                    Sign up free
                                </Link>
                            </div>
                        )}

                        {/* ── Mobile Menu Button ── */}
                        <button
                            onClick={() => setMobileOpen(v => !v)}
                            className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors ml-1"
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* ── Mobile Menu ── */}
                {mobileOpen && (
                    <div className="lg:hidden border-t border-gray-100 bg-white animate-slide-down">
                        <div className="container-xl py-4 space-y-1">
                            {/* Mobile search */}
                            <div className="relative mb-3">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search services..."
                                    className="input pl-9 text-sm"
                                />
                            </div>

                            <Link href="/services" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                                All Services
                            </Link>
                            {categories.map(cat => (
                                <Link key={cat.slug} href={`/services/${cat.slug}`} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
                                    <cat.icon className="w-4 h-4 text-primary-600" /> {cat.name}
                                </Link>
                            ))}
                            <Link href="/craftsmen" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                                Find Craftsmen
                            </Link>
                            <Link href="/become-craftsman" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                                Become a Craftsman
                            </Link>
                            <div className="pt-2 border-t border-gray-100 flex gap-2">
                                <Link href="/auth/login" className="flex-1 btn-secondary justify-center">Log in</Link>
                                <Link href="/auth/register" className="flex-1 btn-primary justify-center">Sign up</Link>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* Spacer for fixed navbar */}
            <div className="h-16" />
        </>
    )
}
