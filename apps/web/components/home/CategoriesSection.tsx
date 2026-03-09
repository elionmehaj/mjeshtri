import Link from 'next/link'
import { Droplets, Zap, Hammer, Paintbrush, Car, Wind, Wrench, Home, ArrowRight } from 'lucide-react'

const categories = [
    { name: 'Plumbing', icon: Droplets, slug: 'plumbing', color: 'bg-blue-50 text-blue-600 group-hover:bg-blue-100', count: '480+ pros', gradient: 'from-blue-400 to-blue-600' },
    { name: 'Electrical', icon: Zap, slug: 'electrical', color: 'bg-amber-50 text-amber-600 group-hover:bg-amber-100', count: '360+ pros', gradient: 'from-amber-400 to-amber-600' },
    { name: 'Carpentry', icon: Hammer, slug: 'carpentry', color: 'bg-orange-50 text-orange-600 group-hover:bg-orange-100', count: '290+ pros', gradient: 'from-orange-400 to-orange-600' },
    { name: 'Painting', icon: Paintbrush, slug: 'painting', color: 'bg-purple-50 text-purple-600 group-hover:bg-purple-100', count: '210+ pros', gradient: 'from-purple-400 to-purple-600' },
    { name: 'Auto Mechanics', icon: Car, slug: 'mechanics', color: 'bg-gray-100 text-gray-700 group-hover:bg-gray-200', count: '175+ pros', gradient: 'from-gray-500 to-gray-700' },
    { name: 'HVAC', icon: Wind, slug: 'hvac', color: 'bg-cyan-50 text-cyan-600 group-hover:bg-cyan-100', count: '130+ pros', gradient: 'from-cyan-400 to-cyan-600' },
    { name: 'Home Repair', icon: Home, slug: 'repair', color: 'bg-green-50 text-green-600 group-hover:bg-green-100', count: '390+ pros', gradient: 'from-green-400 to-green-600' },
    { name: 'View All', icon: Wrench, slug: '', color: 'bg-primary-50 text-primary-600 group-hover:bg-primary-100', count: '50+ types', gradient: 'from-primary-500 to-primary-800' },
]

export function CategoriesSection() {
    return (
        <section className="section bg-gray-50">
            <div className="container-xl">

                {/* Header */}
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">Browse by Service</p>
                        <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900">
                            What do you need done?
                        </h2>
                    </div>
                    <Link href="/services" className="hidden md:flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700">
                        All Services <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {categories.map((cat) => {
                        const href = cat.slug ? `/services/${cat.slug}` : '/services'
                        return (
                            <Link
                                key={cat.name}
                                href={href}
                                className="group card-hover p-5 flex flex-col items-start gap-3 rounded-2xl cursor-pointer"
                            >
                                {/* Icon */}
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${cat.color}`}>
                                    <cat.icon className="w-6 h-6" />
                                </div>

                                {/* Label */}
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm leading-snug">{cat.name}</p>
                                    <p className="text-xs text-gray-400 mt-0.5">{cat.count}</p>
                                </div>

                                {/* Arrow */}
                                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-primary-500 group-hover:translate-x-1 transition-all mt-auto self-end" />
                            </Link>
                        )
                    })}
                </div>

                {/* Mobile link */}
                <div className="mt-6 text-center md:hidden">
                    <Link href="/services" className="btn-secondary">View all services</Link>
                </div>
            </div>
        </section>
    )
}
