import Link from 'next/link'
import { Wrench, Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react'

const services = [
    { name: 'Plumbing', href: '/services/plumbing' },
    { name: 'Electrical', href: '/services/electrical' },
    { name: 'Carpentry', href: '/services/carpentry' },
    { name: 'Painting', href: '/services/painting' },
    { name: 'Mechanics', href: '/services/mechanics' },
    { name: 'HVAC', href: '/services/hvac' },
    { name: 'General Repair', href: '/services/repair' },
    { name: 'View all →', href: '/services' },
]

const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Become a Craftsman', href: '/become-craftsman' },
    { name: 'Blog', href: '/blog' },
    { name: 'Help Center', href: '/help' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
]

const legal = [
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Refund Policy', href: '/refunds' },
]

const socials = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter / X' },
]

export function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">

            {/* ── CTA Banner ── */}
            <div className="bg-gradient-hero">
                <div className="container-xl py-14 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="font-heading text-2xl font-bold text-white">
                            Ready to find your craftsman?
                        </h2>
                        <p className="text-blue-100 mt-1 text-sm">
                            Join thousands of satisfied clients across Albania.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Link href="/services" className="btn-accent btn-lg">
                            Find a Craftsman
                        </Link>
                        <Link
                            href="/become-craftsman"
                            className="btn btn-lg bg-white/10 text-white border border-white/20 hover:bg-white/20"
                        >
                            List Your Services
                        </Link>
                    </div>
                </div>
            </div>

            {/* ── Main Footer ── */}
            <div className="container-xl py-14">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">

                    {/* Brand */}
                    <div className="col-span-2 md:col-span-4 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                                <Wrench className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-heading font-bold text-xl text-white">Mjeshtri</span>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed mb-5">
                            Albania&apos;s #1 platform for hiring verified, skilled craftsmen for any home or
                            business project. Fast, trusted, local.
                        </p>

                        {/* Contact */}
                        <div className="space-y-2 text-sm text-gray-400">
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-gray-500 shrink-0" />
                                <span>Tirana, Albania</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gray-500 shrink-0" />
                                <a href="mailto:hello@mjeshtri.al" className="hover:text-white transition-colors">
                                    hello@mjeshtri.al
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-gray-500 shrink-0" />
                                <a href="tel:+355691234567" className="hover:text-white transition-colors">
                                    +355 69 123 4567
                                </a>
                            </div>
                        </div>

                        {/* Socials */}
                        <div className="flex gap-3 mt-5">
                            {socials.map(s => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors"
                                >
                                    <s.icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Services
                        </h3>
                        <ul className="space-y-2.5">
                            {services.map(l => (
                                <li key={l.name}>
                                    <Link href={l.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Company
                        </h3>
                        <ul className="space-y-2.5">
                            {quickLinks.map(l => (
                                <li key={l.name}>
                                    <Link href={l.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Legal
                        </h3>
                        <ul className="space-y-2.5">
                            {legal.map(l => (
                                <li key={l.name}>
                                    <Link href={l.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* App Badges */}
                        <div className="mt-6 space-y-2">
                            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Coming soon</p>
                            <div className="bg-gray-800 rounded-lg px-3 py-2 text-xs text-gray-400 flex items-center gap-2 w-fit">
                                <span>🍎</span> App Store
                            </div>
                            <div className="bg-gray-800 rounded-lg px-3 py-2 text-xs text-gray-400 flex items-center gap-2 w-fit">
                                <span>▶</span> Google Play
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Bottom Bar ── */}
            <div className="border-t border-gray-800">
                <div className="container-xl py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} Mjeshtri. All rights reserved.</p>
                    <p>Made with ❤️ in Albania</p>
                </div>
            </div>
        </footer>
    )
}
