import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import {
  HeartPulse,
  Upload,
  ScanLine,
  FileCheck2,
  ShieldCheck,
} from 'lucide-react'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <>
      <Navbar />

      <div className="flex min-h-screen flex-col">
        <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-b from-blue-50 via-white to-slate-50 pb-20 pt-12 lg:pb-28 lg:pt-20">
          <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-blue-200/30 via-sky-100/20 to-cyan-100/30 blur-3xl" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
              <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
                <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                  Your Personal Health <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    Assistant
                  </span>
                </h1>

                <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl lg:mx-0">
                  Upload your health report, understand key insights, and get AI-powered guidance for a healthier lifestyle.
                </p>

                <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
                  <Link
                    to="/features"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-700 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-700/25 transition-all hover:-translate-y-0.5 hover:bg-blue-800 sm:w-auto"
                  >
                    Features <FiArrowRight className="h-5 w-5" />
                  </Link>

                  <Link
                    to="/how-it-works"
                    className="inline-flex w-full items-center justify-center rounded-full border border-blue-200 bg-white px-7 py-4 text-base font-semibold text-gray-800 transition hover:border-blue-300 hover:bg-blue-50 sm:w-auto"
                  >
                    How It Works
                  </Link>
                </div>
              </div>

              <div className="relative flex items-center justify-center lg:col-span-5">
                <div className="relative w-full max-w-md rounded-3xl border border-blue-700/50 bg-gradient-to-tr from-blue-950 via-blue-900 to-cyan-800 p-1 shadow-2xl shadow-blue-950/20">
                  <div className="overflow-hidden rounded-[22px] bg-blue-950/80">
                    <div className="flex h-96 items-center justify-center overflow-hidden bg-gradient-to-b from-blue-900/60 to-blue-950">
                      <div className="relative flex items-center justify-center">
                        <div className="flex h-48 w-48 items-center justify-center rounded-full bg-blue-400/10 animate-[heartbeat-glow_2s_ease-in-out_infinite]">
                          <HeartPulse className="h-32 w-32 text-cyan-300 drop-shadow-[0_10px_20px_rgba(34,211,238,0.3)] animate-[heartbeat_2s_ease-in-out_infinite]" />
                        </div>
                        <div className="absolute flex h-44 w-44 items-center justify-center rounded-2xl border-2 border-dashed border-cyan-300/60" />
                      </div>
                    </div>
                  </div>
                </div>

                <style>{` @keyframes heartbeat { 0%, 100% { transform: scale(1); }  50% { transform: scale(1.0); } }
                        @keyframes heartbeat-glow { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.03); opacity: 0.7; } }`}</style>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-blue-100 bg-blue-50/50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl space-y-5 text-center">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                How HealthcareAI Works
              </h2>
              <p className="text-base text-gray-600">
                Get clear health insights in four simple, secure steps.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['01', 'Upload Report', 'Upload your health report or enter your symptoms securely.', Upload],
                ['02', 'AI Analysis', 'Our AI reviews important health information and patterns.', ScanLine],
                ['03', 'Health Insights', 'Get a clear summary of key results and health indicators.', FileCheck2],
                ['04', 'Care Guidance', 'Receive helpful wellness guidance and prevention suggestions.', ShieldCheck],
              ].map(([number, title, text, Icon]) => (
                <div
                  key={number}
                  className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:border-blue-300"
                >
                  <div className="mb-4 flex items-center justify-between px-4">
                    <span className="text-2xl font-extrabold text-blue-700">{number}</span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                      <Icon size={23} />
                    </div>
                  </div>
                  <h3 className="mb-2 text-center text-lg font-bold text-gray-900">{title}</h3>
                  <p className="text-center text-sm leading-relaxed text-gray-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  )
}

export default Home