const stats = [
    { value: '12,400+', label: 'Happy Clients', emoji: '😊' },
    { value: '3,800+', label: 'Verified Craftsmen', emoji: '🔧' },
    { value: '28,000+', label: 'Jobs Completed', emoji: '✅' },
    { value: '4.8/5', label: 'Average Rating', emoji: '⭐' },
]

export function StatsSection() {
    return (
        <section className="bg-white border-b border-gray-100">
            <div className="container-xl py-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {stats.map(s => (
                        <div key={s.label} className="group py-2">
                            <div className="text-2xl mb-1">{s.emoji}</div>
                            <div className="font-heading font-bold text-3xl text-gray-900 mb-1">{s.value}</div>
                            <div className="text-sm text-gray-500">{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
