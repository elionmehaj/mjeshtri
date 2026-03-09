import { TrendingUp, Briefcase, MessageSquare, Star, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import Link from 'next/link'

const jobRequests = [
    { id: '1', client: 'Erinda Çela', service: 'Bathroom Plumbing', date: 'Today, 3:00 PM', budget: '5,000 ALL', status: 'pending' },
    { id: '2', client: 'Sokol Basha', service: 'Kitchen Pipe Fix', date: 'Tomorrow, 8:00 AM', budget: '3,500 ALL', status: 'pending' },
    { id: '3', client: 'Lira Haxhija', service: 'Water Heater', date: 'Mar 15, 10:00 AM', budget: '12,000 ALL', status: 'confirmed' },
]

export default function CraftsmanDashboard() {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container-xl py-8">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="font-heading font-bold text-2xl text-gray-900">
                            Welcome back, Artan! 🔧
                        </h1>
                        <p className="text-gray-500 text-sm mt-1">You have 2 new job requests.</p>
                    </div>
                    <Link href="/dashboard/craftsman/profile" className="btn-secondary">
                        Edit Profile
                    </Link>
                </div>

                {/* KPI Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'This Month Revenue', value: '48,500 ALL', icon: TrendingUp, color: 'text-green-600 bg-green-50' },
                        { label: 'Active Jobs', value: '3', icon: Briefcase, color: 'text-blue-600 bg-blue-50' },
                        { label: 'New Messages', value: '5', icon: MessageSquare, color: 'text-primary-600 bg-primary-50' },
                        { label: 'Avg Rating', value: '4.9', icon: Star, color: 'text-amber-600 bg-amber-50' },
                    ].map(kpi => (
                        <div key={kpi.label} className="card p-5 flex items-center gap-4">
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${kpi.color}`}>
                                <kpi.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-lg font-bold text-gray-900 leading-none">{kpi.value}</p>
                                <p className="text-xs text-gray-500 mt-1">{kpi.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Job Requests */}
                    <div className="lg:col-span-2 card p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="font-semibold text-gray-900">Job Requests</h2>
                            <Link href="/dashboard/craftsman/jobs" className="text-sm text-primary-600">View all</Link>
                        </div>
                        <div className="space-y-3">
                            {jobRequests.map(j => (
                                <div key={j.id} className="p-4 rounded-xl border border-gray-100 hover:border-primary-100 hover:bg-primary-50/30 transition-all">
                                    <div className="flex items-start justify-between gap-4 mb-3">
                                        <div>
                                            <p className="font-medium text-gray-900 text-sm">{j.service}</p>
                                            <p className="text-xs text-gray-500 mt-0.5">by {j.client}</p>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className="font-semibold text-gray-900 text-sm">{j.budget}</p>
                                            <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                                                <Clock className="w-3 h-3" /> {j.date}
                                            </p>
                                        </div>
                                    </div>
                                    {j.status === 'pending' && (
                                        <div className="flex gap-2">
                                            <button className="flex-1 flex items-center justify-center gap-1.5 btn-primary text-xs py-1.5">
                                                <CheckCircle className="w-3.5 h-3.5" /> Accept
                                            </button>
                                            <button className="flex-1 flex items-center justify-center gap-1.5 btn-secondary text-xs py-1.5 border-red-200 text-red-600 hover:bg-red-50">
                                                <XCircle className="w-3.5 h-3.5" /> Decline
                                            </button>
                                            <Link href={`/messages`} className="flex items-center justify-center gap-1.5 btn-secondary text-xs py-1.5 px-3">
                                                <MessageSquare className="w-3.5 h-3.5" />
                                            </Link>
                                        </div>
                                    )}
                                    {j.status === 'confirmed' && (
                                        <span className="badge-green">Confirmed</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right column */}
                    <div className="space-y-5">
                        {/* Profile completion */}
                        <div className="card p-5">
                            <h2 className="font-semibold text-gray-900 mb-4">Profile Completion</h2>
                            <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-gray-600">85% complete</span>
                                <span className="text-primary-600 font-medium">+15%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-2 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full" style={{ width: '85%' }} />
                            </div>
                            <div className="mt-4 space-y-2">
                                <div className="flex items-center gap-2 text-xs text-amber-600">
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                    Add your portfolio photos
                                </div>
                                <div className="flex items-center gap-2 text-xs text-amber-600">
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                    Set your service areas
                                </div>
                            </div>
                        </div>

                        {/* Today's schedule */}
                        <div className="card p-5">
                            <h2 className="font-semibold text-gray-900 mb-4">Today&apos;s Schedule</h2>
                            <div className="space-y-2">
                                {[
                                    { time: '9:00 AM', job: 'Water heater — Sokol Basha' },
                                    { time: '1:30 PM', job: 'Leaky faucet — Mirela Demi' },
                                    { time: '4:00 PM', job: 'Pipe inspection — Kled Hoxhaj' },
                                ].map(s => (
                                    <div key={s.time} className="flex gap-3 text-sm">
                                        <span className="text-gray-400 w-16 shrink-0">{s.time}</span>
                                        <span className="text-gray-700 truncate">{s.job}</span>
                                    </div>
                                ))}
                            </div>
                            <Link href="/dashboard/craftsman/schedule" className="btn-secondary w-full justify-center mt-4 text-sm">
                                Manage Schedule
                            </Link>
                        </div>

                        {/* Quick earnings */}
                        <div className="card p-5 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
                            <p className="text-blue-100 text-xs font-medium uppercase tracking-wider mb-1">Monthly Earnings</p>
                            <p className="font-heading font-bold text-3xl">48,500 ALL</p>
                            <p className="text-blue-200 text-xs mt-1">↑ 12% vs last month</p>
                            <Link href="/dashboard/craftsman/earnings" className="inline-block mt-4 text-xs bg-white/20 hover:bg-white/30 text-white border border-white/20 rounded-lg px-3 py-1.5 transition-colors">
                                View earnings →
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
