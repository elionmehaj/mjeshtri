import { Star } from 'lucide-react'

const testimonials = [
    {
        name: 'Erinda Çela',
        role: 'Homeowner, Tirana',
        rating: 5,
        comment: 'Found an amazing plumber within 2 hours. The quality of work was outstanding and the pricing was transparent. Will definitely use Mjeshtri again!',
        avatar: 'E',
        color: 'bg-purple-500',
    },
    {
        name: 'Sokol Basha',
        role: 'Property Manager',
        rating: 5,
        comment: 'I manage 8 apartments and Mjeshtri is my go-to for all maintenance needs. The craftsmen are professional, punctual, and the app makes scheduling effortless.',
        avatar: 'S',
        color: 'bg-blue-500',
    },
    {
        name: 'Mirela Demi',
        role: 'Small Business Owner',
        rating: 5,
        comment: 'We had our office fully rewired and repainted. Both craftsmen were verified and excellent. The review system really helps you choose the right person.',
        avatar: 'M',
        color: 'bg-green-500',
    },
]

function StarRating({ count }: { count: number }) {
    return (
        <div className="flex gap-0.5">
            {Array.from({ length: count }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
            ))}
        </div>
    )
}

export function TestimonialsSection() {
    return (
        <section className="section bg-gray-50">
            <div className="container-xl">

                <div className="text-center max-w-xl mx-auto mb-12">
                    <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">Testimonials</p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900">
                        What our clients say
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <div key={i} className="card p-6 flex flex-col gap-4">
                            <StarRating count={t.rating} />
                            <p className="text-gray-600 text-sm leading-relaxed flex-1">&ldquo;{t.comment}&rdquo;</p>
                            <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                                <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                                    <p className="text-xs text-gray-400">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
