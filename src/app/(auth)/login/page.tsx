"use client"

import { LoginForm } from "@/components/login-form"
import Image from "next/image"

export default function LoginPage() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <div className="flex flex-col items-center gap-3 self-center text-center">
        <div className="flex flex-col items-center px-6 py-4 rounded-2xl bg-white shadow-lg border border-slate-100">
          <Image 
            src="/elevate-blimp-logo.png" 
            alt="Elevate Clipping Logo" 
            width={110} 
            height={54} 
            className="h-14 w-auto object-contain mb-2" 
            priority 
          />
          <div 
            className="flex flex-col items-center leading-none select-none"
            style={{ fontFamily: '"Segoe UI", system-ui, -apple-system, sans-serif', color: '#05132c' }}
          >
            <span className="font-bold text-xl tracking-wider leading-tight text-[#05132c]">ELEVATE</span>
            <span className="font-bold text-xl tracking-wider leading-tight text-[#05132c] mt-1">CLIPPING</span>
          </div>
        </div>
        <span className="text-sm text-[#E5E5E5]/70">Modern operations, simplified tracking.</span>
      </div>
      <LoginForm />
    </div>
  )
}
