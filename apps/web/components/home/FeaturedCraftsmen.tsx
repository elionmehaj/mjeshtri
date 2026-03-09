import Link from 'next/link'
import Image from 'next/image'
import { Star, MapPin, CheckCircle, ArrowRight } from 'lucide-react'

const craftsmen = [
    {
        id: '1',
        name: 'Artan Hoxha',
        profession: 'Master Plumber',
        rating: 4.9,
        reviews: 128,
        location: 'Tirana, Albania',
        price: '2,500 ALL/hr',
        verified: true,
        tags: ['Pipe Installation', 'Leak Repair', 'Water Heaters'],
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80',
        completedJobs: 340,
    },
    {
        id: '2',
        name: 'Blerim Krasniqi',
        profession: 'Electrical Engineer',
        rating: 4.8,
        reviews: 97,
        location: 'Durrës, Albania',
        price: '3,000 ALL/hr',
        verified: true,
        tags: ['Wiring', 'Panel Upgrades', 'Smart Home'],
        image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=300&q=80',
        completedJobs: 215,
    },
    {
        id: '3',
        name: 'Gent Dervishi',
        profession: 'Master Carpenter',
        rating: 4.9,
        reviews: 74,
        location: 'Shkodër, Albania',
        price: '2,200 ALL/hr',
        verified: true,
        tags: ['Custom Furniture', 'Flooring', 'Renovations'],
        image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=300&q=80',
        completedJobs: 183,
    },
    {
        id: '4',
        name: 'Kujtim Shehu',
        profession: 'Professional Painter',
        rating: 4.7,
        reviews: 56,
        location: 'Vlorë, Albania',
        price: '1,800 ALL/hr',
        verified: true,
        tags: ['Interior', 'Exterior', 'Decorative'],
        image: 'https://images.unsplash.com/photo-1590677175800-8e5b8c7c4a8e?w=300&q=80',
        completedJobs: 142,
    },
]

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(i => (
                <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${i <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
                />
            ))}
        </div>
    )
}

export function FeaturedCraftsmen() {
    return (
        <section className="section bg-gray-50">
            <div className="container-xl">

                <div className="flex items-end justify-between mb-10">
                    <div>
                        <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">
                            Top Rated
                        </p>
                        <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900">
                            Featured craftsmen
                        </h2>
                    </div>
                    <Link href="/craftsmen" className="hidden md:flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700">
                        View all <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {craftsmen.map(c => (
                        <Link
                            key={c.id}
                            href={`/craftsman/${c.id}`}
                            className="group card-hover overflow-hidden"
                        >
                            {/* Photo */}
                            <div className="relative h-48 overflow-hidden">
                                <Image
                                    src={c.image}
                                    alt={c.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                />
                                {c.verified && (
                                    <div className="absolute top-3 left-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm text-green-600 text-xs font-semibold px-2 py-1 rounded-full">
                                        <CheckCircle className="w-3 h-3" /> Verified
                                    </div>
                                )}
                                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
                            </div>

                            {/* Info */}
                            <div className="p-4">
                                <h3 className="font-semibold text-gray-900 text-sm">{c.name}</h3>
                                <p className="text-xs text-primary-600 font-medium mt-0.5">{c.profession}</p>

                                <div className="flex items-center gap-2 mt-2.5">
                                    <StarRating rating={c.rating} />
                                    <span className="text-xs font-semibold text-gray-700">{c.rating}</span>
                                    <span className="text-xs text-gray-400">({c.reviews})</span>
                                </div>

                                <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                                    <MapPin className="w-3 h-3" />
                                    <span>{c.location}</span>
                                </div>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-1.5 mt-3">
                                    {c.tags.slice(0, 2).map(tag => (
                                        <span key={tag} className="badge-blue text-xs">{tag}</span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                                    <span className="text-sm font-bold text-gray-900">{c.price}</span>
                                    <span className="text-xs text-gray-400">{c.completedJobs} jobs done</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="text-center mt-8 md:hidden">
                    <Link href="/craftsmen" className="btn-secondary">View all craftsmen</Link>
                </div>
            </div>
        </section>
    )
}
