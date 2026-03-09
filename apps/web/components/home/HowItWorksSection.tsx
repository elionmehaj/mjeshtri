import { Search, Calendar, CheckCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const steps = [
    {
        number: '01',
        icon: Search,
        title: 'Describe your job',
        desc: 'Tell us what you need — service type, location, and when. It takes under 2 minutes.',
        color: 'bg-primary-50 text-primary-600',
        border: 'border-primary-100',
    },
    {
        number: '02',
        icon: Calendar,
        title: 'Choose your craftsman',
        desc: 'Browse verified craftsmen, compare ratings and prices, then pick the best fit.',
        color: 'bg-accent-50 text-accent-600',
        border: 'border-accent-100',
    },
    {
        number: '03',
        icon: CheckCircle,
        title: 'Job done, pay safely',
        desc: 'Your craftsman arrives on time. Pay securely through the platform once satisfied.',
        color: 'bg-green-50 text-green-600',
        border: 'border-green-100',
    },
]

export function HowItWorksSection() {
    return (
        <section className="section bg-white">
            <div className="container-xl">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">
                        Simple & fast
                    </p>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900">
                        How Mjeshtri works
                    </h2>
                    <p className="text-gray-500 mt-3 text-lg">
                        Get professional help in 3 easy steps.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid md:grid-cols-3 gap-6 relative">
                    {/* Connection line (desktop) */}
                    <div className="absolute top-14 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary-200 via-accent-200 to-green-200 hidden md:block" />

                    {steps.map((step, i) => (
                        <div key={step.number} className={`card p-7 border-2 ${step.border} relative`}>
                            {/* Number tag */}
                            <span className="absolute -top-3.5 left-6 bg-white border border-gray-200 text-xs font-bold text-gray-400 px-2.5 py-0.5 rounded-full">
                                Step {step.number}
                            </span>

                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${step.color}`}>
                                <step.icon className="w-7 h-7" />
                            </div>

                            <h3 className="font-heading font-bold text-xl text-gray-900 mb-2.5">
                                {step.title}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>

                            {i < steps.length - 1 && (
                                <ArrowRight className="absolute -right-4 top-1/2 -translate-y-1/2 w-7 h-7 text-gray-200 hidden md:block z-10" />
                            )}
                        </div>
                    ))}
                </div>

                <div className="text-center mt-10">
                    <Link href="/how-it-works" className="btn-secondary">
                        Learn more about how it works
                    </Link>
                </div>
            </div>
        </section>
    )
}
