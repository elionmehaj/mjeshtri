'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock, Wrench, ArrowRight } from 'lucide-react'

export default function LoginPage() {
    const [showPass, setShowPass] = useState(false)
    const [formData, setFormData] = useState({ email: '', password: '', remember: false })
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setLoading(true)
        // TODO: Call NextAuth signIn()
        await new Promise(r => setTimeout(r, 1000))
        setLoading(false)
    }

    return (
        <div className="min-h-screen flex">

            {/* ── Left panel (decorative) ── */}
            <div className="hidden lg:flex flex-col justify-between w-2/5 bg-gradient-hero p-10">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                        <Wrench className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-heading font-bold text-xl text-white">Mjeshtri</span>
                </Link>

                <div className="space-y-6">
                    <h2 className="font-heading font-bold text-4xl text-white leading-tight">
                        Albania&apos;s most trusted craftsmen marketplace
                    </h2>
                    <div className="space-y-4">
                        {[
                            '✅  3,800+ verified craftsmen',
                            '🔒  Secure escrow payments',
                            '⭐  4.8/5 average rating',
                            '📍  Available in 20+ cities',
                        ].map(f => (
                            <p key={f} className="text-blue-100 text-sm">{f}</p>
                        ))}
                    </div>
                </div>

                <p className="text-blue-200 text-xs">© 2026 Mjeshtri. All rights reserved.</p>
            </div>

            {/* ── Right panel (form) ── */}
            <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-md">

                    {/* Mobile logo */}
                    <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
                        <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                            <Wrench className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-heading font-bold text-xl text-gray-900">Mjeshtri</span>
                    </Link>

                    <h1 className="font-heading font-bold text-2xl text-gray-900 mb-1.5">
                        Welcome back
                    </h1>
                    <p className="text-gray-500 text-sm mb-8">
                        Sign in to your account to continue.
                    </p>

                    {/* Social login */}
                    <div className="flex gap-3 mb-6">
                        <button className="flex-1 btn-secondary justify-center gap-2 py-2.5">
                            <svg className="w-4 h-4" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            Continue with Google
                        </button>
                    </div>

                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex-1 h-px bg-gray-200" />
                        <span className="text-xs text-gray-400">or sign in with email</span>
                        <div className="flex-1 h-px bg-gray-200" />
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="email" className="label">Email address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="you@example.com"
                                    className="input pl-9"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label htmlFor="password" className="label mb-0">Password</label>
                                <Link href="/auth/forgot-password" className="text-xs text-primary-600 hover:underline">
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    id="password"
                                    type={showPass ? 'text' : 'password'}
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    placeholder="••••••••"
                                    className="input pl-9 pr-9"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(v => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={formData.remember}
                                onChange={e => setFormData({ ...formData, remember: e.target.checked })}
                                className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                            />
                            <span className="text-sm text-gray-600">Remember me for 30 days</span>
                        </label>

                        <button type="submit" disabled={loading} className="btn-primary w-full btn-lg justify-center mt-2 disabled:opacity-70">
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Signing in...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">Sign in <ArrowRight className="w-4 h-4" /></span>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        Don&apos;t have an account?{' '}
                        <Link href="/auth/register" className="text-primary-600 font-medium hover:underline">
                            Sign up for free
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
