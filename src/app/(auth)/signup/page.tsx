'use client'

import React, { useState } from 'react'
import { Mail, Lock, Eye, EyeOff, Bot, ArrowLeft, User, CheckSquare } from 'lucide-react'

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate register
    setTimeout(() => {
      setLoading(false)
      window.location.href = '/'
    }, 1500)
  }

  return (
    <div className="w-full max-w-md bg-white border divider rounded-3xl p-8 shadow-elevated relative overflow-hidden">
      
      {/* Back button */}
      <a 
        href="/" 
        className="absolute top-6 left-6 text-xs text-text-3 hover:text-brand-600 font-semibold flex items-center gap-1 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back
      </a>

      <div className="text-center space-y-2 mt-6 mb-8">
        <div className="inline-flex bg-brand-600 p-2.5 rounded-xl text-white shadow-glow-teal mx-auto mb-2">
          <Bot className="w-6 h-6 animate-pulse-slow" />
        </div>
        <h2 className="text-2xl font-extrabold text-brand-950">Start Free Trial</h2>
        <p className="text-xs text-text-3 font-semibold">Get 1 active agent and 5 mock calls free of charge</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-brand-950 block">Full Name</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-text-4">
              <User className="w-4 h-4" />
            </span>
            <input 
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-brand-950 block">Email Address</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-text-4">
              <Mail className="w-4 h-4" />
            </span>
            <input 
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@agency.com"
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-brand-950 block">Password</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-text-4">
              <Lock className="w-4 h-4" />
            </span>
            <input 
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-field pl-10 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-4 hover:text-brand-600"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-start gap-2 pt-2">
          <input 
            type="checkbox" 
            required 
            id="terms"
            className="w-4 h-4 mt-0.5 border-brand-200 rounded focus:ring-brand-500 accent-brand-600" 
          />
          <label htmlFor="terms" className="text-[11px] text-text-2 font-medium leading-relaxed">
            I agree to the{' '}
            <a href="#" className="text-brand-600 hover:text-brand-800 font-bold">Terms of Service</a> and{' '}
            <a href="#" className="text-brand-600 hover:text-brand-800 font-bold">Privacy Policy</a>
          </label>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="btn-primary w-full py-3 text-xs font-bold mt-6 shadow-glow-teal disabled:opacity-50"
        >
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div className="text-center mt-6 text-xs text-text-2 font-medium">
        Already have an account?{' '}
        <a href="/login" className="text-brand-600 hover:text-brand-800 font-bold transition-colors">
          Sign In
        </a>
      </div>

    </div>
  )
}
