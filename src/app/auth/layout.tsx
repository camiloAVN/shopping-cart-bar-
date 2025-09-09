import Link from "next/link";
import { LiaCocktailSolid } from "react-icons/lia";
import { FaArrowLeft } from "react-icons/fa";

export default function AuthLayout({children}: Readonly<{children: React.ReactNode;}>) {
  return (

    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-black flex items-center justify-center p-4">   
      {/* Background Pattern Overlay */}

      <Link href='/' className="absolute top-5 left-5">
        <FaArrowLeft size={50} className="text-indigo-200"/>
      </Link>

      {/* Main Container */}
      <div className="relative w-full max-w-md">
        
        {/* Logo Section */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center group">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-black rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-lime-400/25 transition-all duration-300 mb-4">
              <LiaCocktailSolid className="text-white font-bold text-2xl"/>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Xenith Bar</h1>
            <p className="text-white/70 text-sm">Control de sistema</p>
          </Link>
        </div>

        {/* Auth Card */}
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-100/50 p-6 sm:p-8">
          {children}
        </div>

        {/* Footer Links */}
        <div className="mt-6 text-center">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/60">
            <Link href="/privacy" className="hover:text-white/80 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white/80 transition-colors">
              Terms of Service
            </Link>
            <Link href="/support" className="hover:text-white/80 transition-colors">
              Support
            </Link>
          </div>
          <p className="mt-4 text-xs text-white/40">
            © 2025 AgentStore. All rights reserved.
          </p>
        </div>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <Link 
            href="/"
            className="inline-flex items-center space-x-2 text-white/70 hover:text-white/90 transition-colors text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Floating Elements for Visual Appeal */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-lime-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-400/10 rounded-full blur-2xl animate-pulse delay-500"></div>
    </div>

  );
}
