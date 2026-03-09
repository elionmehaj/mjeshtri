import { CalendarDays, MessageSquare, Clock, Heart, Star, CheckCircle, Search } from 'lucide-react'
import Link from 'next/link'

const bookings = [
    { id: '1', craftsman: 'Artan Hoxha', service: 'Pipe Leak Repair', date: 'Today, 2:00 PM', status: 'confirmed', statusLabel: 'Confirmed' },
    { id: '2', craftsman: 'Blerim Dushi', service: 'Electrical Wiring', date: 'Tomorrow, 10:00 AM', status: 'pending', statusLabel: 'Pending' },
    { id: '3', craftsman: 'Gent Marku', service: 'Cabinet Install', date: 'Mar 14, 9:00 AM', status: 'in_progress', statusLabel: 'In Progress' },
]

const statusColors: Record<string, string> = {
    confirmed: 'badge-green',
    pending: 'badge-amber',
    in_progress: 'badge-blue',
    completed: 'badge-gray',
    cancelled: 'badge-red',
}

const recentMessages = [
    { name: 'Artan Hoxha', preview: 'I\'ll be there at 2PM sharp!', time: '5m ago', unread: true },
    { name: 'Blerim Dushi', preview: 'Can we reschedule to 11AM?', time: '1h ago', unread: false },
]

export default function ClientDashboard() {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container-xl py-8">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="font-heading font-bold text-2xl text-gray-900">Good morning, Erinda! 👋</h1>
                        <p className="text-gray-500 text-sm mt-1">Here&apos;s what&apos;s happening with your bookings.</p>
                    </div>
                    <Link href="/services" className="btn-primary">
                        <Search className="w-4 h-4" /> Find a craftsman
                    </Link>
                </div>

                {/* KPI Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Active Bookings', value: '3', icon: CalendarDays, color: 'text-blue-600 bg-blue-50' },
                        { label: 'Unread Messages', value: '2', icon: MessageSquare, color: 'text-primary-600 bg-primary-50' },
                        { label: 'Jobs Completed', value: '14', icon: CheckCircle, color: 'text-green-600 bg-green-50' },
                        { label: 'Avg Rating Given', value: '4.8', icon: Star, color: 'text-amber-600 bg-amber-50' },
                    ].map(kpi => (
                        <div key={kpi.label} className="card p-5 flex items-center gap-4">
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${kpi.color}`}>
                                <kpi.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                                <p className="text-xs text-gray-500 mt-0.5">{kpi.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Active Bookings */}
                    <div className="lg:col-span-2 card p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="font-semibold text-gray-900">Active Bookings</h2>
                            <Link href="/dashboard/client/bookings" className="text-sm text-primary-600 hover:underline">View all</Link>
                        </div>
                        <div className="space-y-3">
                            {bookings.map(b => (
                                <div key={b.id} className="flex items-center gap-4 p-3.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm shrink-0">
                                        {b.craftsman[0]}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-sm text-gray-900">{b.craftsman}</p>
                                        <p className="text-xs text-gray-500 truncate">{b.service}</p>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <span className={`badge ${statusColors[b.status]} mb-1`}>{b.statusLabel}</span>
                                        <p className="text-xs text-gray-400">{b.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Link href="/request" className="btn-primary w-full justify-center mt-5">
                            + New Job Request
                        </Link>
                    </div>

                    {/* Right column */}
                    <div className="space-y-5">
                        {/* Recent Messages */}
                        <div className="card p-5">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="font-semibold text-gray-900">Messages</h2>
                                <Link href="/messages" className="text-sm text-primary-600">Open</Link>
                            </div>
                            <div className="space-y-3">
                                {recentMessages.map(m => (
                                    <div key={m.name} className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                            {m.name[0]}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between">
                                                <p className="text-sm font-medium text-gray-900">{m.name}</p>
                                                <span className="text-xs text-gray-400">{m.time}</span>
                                            </div>
                                            <p className="text-xs text-gray-500 truncate">{m.preview}</p>
                                        </div>
                                        {m.unread && <span className="w-2 h-2 bg-primary-500 rounded-full mt-1.5 shrink-0" />}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Upcoming */}
                        <div className="card p-5">
                            <h2 className="font-semibold text-gray-900 mb-4">Next appointment</h2>
                            <div className="bg-primary-50 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-primary-600 text-xs font-medium mb-2">
                                    <Clock className="w-3.5 h-3.5" /> Today at 2:00 PM
                                </div>
                                <p className="font-semibold text-gray-900 text-sm">Pipe Leak Repair</p>
                                <p className="text-xs text-gray-500 mt-1">with Artan Hoxha</p>
                                <div className="flex gap-2 mt-4">
                                    <Link href="/messages/1" className="btn-primary text-xs px-3 py-1.5 flex-1 justify-center">Message</Link>
                                    <button className="btn-secondary text-xs px-3 py-1.5 flex-1 justify-center">Details</button>
                                </div>
                            </div>
                        </div>

                        {/* Favorites */}
                        <div className="card p-5">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                                    <Heart className="w-4 h-4 text-red-400" /> Favorites
                                </h2>
                                <Link href="/dashboard/client/favorites" className="text-sm text-primary-600">View all</Link>
                            </div>
                            <p className="text-sm text-gray-400">You have saved 4 craftsmen.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
