import { Users, Briefcase, TrendingUp, AlertTriangle, CheckCircle, XCircle, Clock, DollarSign, Eye, Shield, BarChart3 } from 'lucide-react'
import Link from 'next/link'

const kpis = [
    { label: 'Total Users', value: '16,230', change: '+8.2%', icon: Users, color: 'text-primary-600 bg-primary-50' },
    { label: 'Active Craftsmen', value: '3,840', change: '+5.1%', icon: Briefcase, color: 'text-blue-600 bg-blue-50' },
    { label: 'Revenue (Month)', value: '2.4M ALL', change: '+12.4%', icon: DollarSign, color: 'text-green-600 bg-green-50' },
    { label: 'Pending Reviews', value: '24', change: 'actions', icon: AlertTriangle, color: 'text-amber-600 bg-amber-50' },
]

const pendingVerifications = [
    { name: 'Driton Berisha', profession: 'Electrician', submitted: '2h ago', docs: true },
    { name: 'Alban Krasniqi', profession: 'Plumber', submitted: '5h ago', docs: true },
    { name: 'Fatos Gjoni', profession: 'HVAC Technician', submitted: '1d ago', docs: false },
]

const recentJobs = [
    { id: '#4831', client: 'Erinda Çela', craftsman: 'Artan Hoxha', service: 'Plumbing', amount: '4,500 ALL', status: 'completed' },
    { id: '#4830', client: 'Sokol Basha', craftsman: 'Blerim Dushi', service: 'Electrical', amount: '8,000 ALL', status: 'in_progress' },
    { id: '#4829', client: 'Mirela Demi', craftsman: 'Gent Marku', service: 'Carpentry', amount: '15,000 ALL', status: 'dispute' },
    { id: '#4828', client: 'Kled Hoxhaj', craftsman: 'Kujtim Shehu', service: 'Painting', amount: '6,200 ALL', status: 'completed' },
]

const statusColors: Record<string, string> = {
    completed: 'badge-green',
    in_progress: 'badge-blue',
    dispute: 'badge-red',
    pending: 'badge-amber',
}

const adminNav = [
    { label: 'Overview', href: '/admin', icon: BarChart3 },
    { label: 'Users', href: '/admin/users', icon: Users },
    { label: 'Jobs', href: '/admin/jobs', icon: Briefcase },
    { label: 'Analytics', href: '/admin/analytics', icon: TrendingUp },
    { label: 'Verifications', href: '/admin/verifications', icon: Shield },
    { label: 'Moderation', href: '/admin/moderation', icon: Eye },
    { label: 'Financials', href: '/admin/financials', icon: DollarSign },
]

export default function AdminDashboard() {
    return (
        <div className="min-h-screen bg-gray-50 flex">

            {/* ── Sidebar ── */}
            <aside className="hidden lg:flex flex-col w-56 bg-gray-900 shrink-0">
                <div className="p-5 border-b border-gray-800">
                    <Link href="/admin" className="font-heading font-bold text-lg text-white">
                        Mjesh<span className="text-accent-400">tri</span>
                        <span className="ml-2 text-xs font-normal text-gray-400 uppercase tracking-wider">Admin</span>
                    </Link>
                </div>
                <nav className="flex-1 p-3 space-y-1">
                    {adminNav.map(n => (
                        <Link
                            key={n.label}
                            href={n.href}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-colors text-sm"
                        >
                            <n.icon className="w-4 h-4" />
                            {n.label}
                        </Link>
                    ))}
                </nav>
                <div className="p-4 border-t border-gray-800">
                    <p className="text-xs text-gray-600">Signed in as</p>
                    <p className="text-sm text-gray-300 font-medium mt-0.5">admin@mjeshtri.al</p>
                </div>
            </aside>

            {/* ── Main Content ── */}
            <main className="flex-1 overflow-auto">
                <div className="p-6 md:p-8">
                    <div className="mb-8">
                        <h1 className="font-heading font-bold text-2xl text-gray-900">Admin Overview</h1>
                        <p className="text-gray-500 text-sm mt-1">Platform snapshot — March 9, 2026</p>
                    </div>

                    {/* KPI Row */}
                    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                        {kpis.map(k => (
                            <div key={k.label} className="card p-5 flex items-start gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${k.color}`}>
                                    <k.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xl font-bold text-gray-900">{k.value}</p>
                                    <p className="text-xs text-gray-500 mt-0.5">{k.label}</p>
                                    <p className={`text-xs font-medium mt-1 ${k.change.includes('+') ? 'text-green-600' : 'text-gray-400'}`}>
                                        {k.change}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-5 gap-6">
                        {/* Recent Jobs Table */}
                        <div className="lg:col-span-3 card p-6">
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="font-semibold text-gray-900">Recent Jobs</h2>
                                <Link href="/admin/jobs" className="text-sm text-primary-600">View all</Link>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="text-left text-xs text-gray-400 uppercase tracking-wider border-b border-gray-100">
                                            <th className="pb-3 font-medium">Job ID</th>
                                            <th className="pb-3 font-medium">Service</th>
                                            <th className="pb-3 font-medium">Amount</th>
                                            <th className="pb-3 font-medium">Status</th>
                                            <th className="pb-3 font-medium"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {recentJobs.map(j => (
                                            <tr key={j.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="py-3 text-gray-500 font-mono text-xs">{j.id}</td>
                                                <td className="py-3">
                                                    <p className="font-medium text-gray-900">{j.service}</p>
                                                    <p className="text-xs text-gray-400">{j.client} → {j.craftsman}</p>
                                                </td>
                                                <td className="py-3 font-semibold text-gray-900">{j.amount}</td>
                                                <td className="py-3">
                                                    <span className={`badge ${statusColors[j.status]}`}>{j.status.replace('_', ' ')}</span>
                                                    {j.status === 'dispute' && (
                                                        <p className="text-xs text-red-500 mt-0.5 font-medium">Needs resolution</p>
                                                    )}
                                                </td>
                                                <td className="py-3">
                                                    <button className="text-xs text-primary-600 hover:underline">View</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Right col */}
                        <div className="lg:col-span-2 space-y-5">
                            {/* Pending Verifications */}
                            <div className="card p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="font-semibold text-gray-900">
                                        Verification Queue
                                        <span className="ml-2 badge-amber">3</span>
                                    </h2>
                                    <Link href="/admin/verifications" className="text-sm text-primary-600">View all</Link>
                                </div>
                                <div className="space-y-3">
                                    {pendingVerifications.map(v => (
                                        <div key={v.name} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50">
                                            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-xs font-bold text-primary-700 shrink-0">
                                                {v.name[0]}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-sm text-gray-900">{v.name}</p>
                                                <p className="text-xs text-gray-500">{v.profession}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <Clock className="w-3 h-3 text-gray-400" />
                                                    <span className="text-xs text-gray-400">{v.submitted}</span>
                                                    {!v.docs && (
                                                        <span className="badge-red ml-1">Missing docs</span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex gap-1 shrink-0">
                                                <button className="p-1.5 rounded-lg hover:bg-green-50 text-green-600 transition-colors">
                                                    <CheckCircle className="w-4 h-4" />
                                                </button>
                                                <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                                                    <XCircle className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick admin actions */}
                            <div className="card p-5">
                                <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
                                <div className="grid grid-cols-2 gap-2">
                                    {[
                                        { label: 'Manage Users', href: '/admin/users', icon: Users },
                                        { label: 'View Disputes', href: '/admin/disputes', icon: AlertTriangle },
                                        { label: 'Analytics', href: '/admin/analytics', icon: TrendingUp },
                                        { label: 'Manage Content', href: '/admin/content', icon: Eye },
                                    ].map(a => (
                                        <Link key={a.label} href={a.href} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gray-50 hover:bg-primary-50 hover:text-primary-600 transition-all text-gray-600 text-center">
                                            <a.icon className="w-5 h-5" />
                                            <span className="text-xs font-medium">{a.label}</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
