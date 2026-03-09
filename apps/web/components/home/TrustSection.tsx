import { ShieldCheck, CreditCard, Clock, ThumbsUp } from 'lucide-react'

const trusts = [
    {
        icon: ShieldCheck,
        title: 'Verified Craftsmen',
        desc: 'Every craftsman is ID-verified and background checked before being listed on our platform.',
        color: 'bg-primary-50 text-primary-600',
    },
    {
        icon: CreditCard,
        title: 'Secure Payments',
        desc: 'Pay only when the job is complete. Funds are held in escrow until you confirm satisfaction.',
        color: 'bg-accent-50 text-accent-600',
    },
    {
        icon: Clock,
        title: 'On-Time Guarantee',
        desc: 'Craftsmen commit to arrival times. Late without notice? We\'ll help you rebook for free.',
        color: 'bg-green-50 text-green-600',
    },
    {
        icon: ThumbsUp,
        title: 'Real Reviews',
        desc: 'All ratings come from verified bookings. You see genuine feedback from real clients.',
        color: 'bg-purple-50 text-purple-600',
    },
]

export function TrustSection() {
    return (
        <section className="section bg-white">
            <div className="container-xl">

                <div className="text-center max-w-xl mx-auto mb-12">
                    <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">
                        Why choose us
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900">
                        Built on trust & quality
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {trusts.map(t => (
                        <div key={t.title} className="flex flex-col gap-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${t.color}`}>
                                <t.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1.5">{t.title}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">{t.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
