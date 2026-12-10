import React from 'react'
import { useNavigate } from 'react-router-dom'
import { UploadCloud, Search, ShieldCheck, HeartPulse, Stethoscope, ArrowRight, Star, BadgeCheck, ShoppingCart } from 'lucide-react'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

const cardCls = 'rounded-xl border border-gray-100 bg-white p-5 shadow-sm'

const steps = [
  {
    icon: UploadCloud,
    title: 'Upload Health Report',
    description:
      'Upload your health report or enter your health information (Symtoms, Diseases etc) securely in HealthcareAI.',
    content: (
      <div className={cardCls}>
        <p className="mb-3 text-sm font-medium text-blue-800">
          Upload your health report
        </p>
        <div className="flex flex-1 flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 py-6 text-center">
          <UploadCloud size={20} className="mb-2 text-blue-600" />
          <p className="text-xs text-gray-500">Click to upload or drag and drop</p>
          <p className="text-[10px] text-gray-400">PDF, JPG, PNG up to 10MB</p>
        </div>
      </div>
    ),
  },
  {
    icon: Search,
    title: 'AI Analysis',
    description:
      'Our AI reviews your health data and identifies important patterns and indicators.',
    content: (
      <div className={cardCls}>
        <p className="mb-3 text-sm font-medium text-blue-800">
          Analyzing your report...
        </p>
        <div className="mb-1 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full w-[72%] rounded-full bg-blue-700" />
          </div>
          <span className="text-sm font-medium text-blue-800">72%</span>
        </div>
        <p className="text-xs text-gray-400">
          Please wait while we analyze your health information.
        </p>
      </div>
    ),
  },
  {
    icon: ShieldCheck,
    title: 'Get Health Insights',
    description:
      'Receive easy-to-understand health insights with confidence scores and useful explanations.',
    content: (
      <div className={cardCls}>
        <p className="mb-3 text-sm font-medium text-blue-800">Health insight</p>
        <p className="text-sm font-medium text-gray-900">
          Wellness summary <span className="text-gray-400">(Available)</span>
        </p>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-xs text-gray-500">Confidence: 92%</span>
          <span className="flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700">
            <BadgeCheck size={11} /> High confidence
          </span>
        </div>
      </div>
    ),
  },
  {
    icon: HeartPulse,
    title: 'Wellness Guidance',
    description:
      'Get personalized wellness suggestions and prevention tips to support a healthier lifestyle.',
    content: (
      <div className={`${cardCls} flex items-center justify-between gap-4`}>
        <div>
          <p className="mb-2 text-sm font-medium text-blue-800">Wellness plan</p>
          <ul className="space-y-1 text-xs text-blue-700">
            <li>• Stay hydrated throughout the day</li>
            <li>• Maintain a balanced diet</li>
            <li>• Get regular movement and exercise</li>
            <li>• Follow up with a healthcare professional</li>
          </ul>
        </div>
        <HeartPulse size={44} className="shrink-0 text-blue-600" />
      </div>
    ),
  },
  {
    icon: ShoppingCart,
    title: 'Get Medicine Links',
    description:
      'Get recommended medicine links from trusted sources based on your health needs.',
    content: (
      <div className={`${cardCls} flex items-center justify-between gap-4`}>
        <div>
          <p className="mb-1 text-sm font-medium text-blue-800">
            Recommended medicine
          </p>
          <p className="text-sm text-gray-700">View medicine and pharmacy links.</p>
        </div>

        
      </div>
    ),
  }

]

export default function HowItWorks() {
  const navigate = useNavigate()

  return (
    <>
      <Navbar />

      <section className="w-full bg-white px-6 py-16">
        
        <div className="mx-auto max-w-5xl">
          <div className="mb-16 grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div>
              

              <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
                How <span className="text-blue-700">HealthcareAI</span> works
              </h2>

              <p className="max-w-md text-gray-500">
                Understand your health information and get wellness guidance in
                just a few simple steps.
              </p>
            </div>

            <div className="relative mx-auto h-44 w-full max-w-xs">
              <div className="absolute right-2 top-0 h-36 w-36 rounded-full bg-blue-50" />

              <div className="absolute right-2 top-1 flex h-44 w-32 rotate-6 flex-col items-center justify-center rounded-[1.4rem] border-4 border-blue-950 bg-white p-2 shadow-xl">
                <HeartPulse size={54} className="animate-heartbeat text-blue-600" />
                <p className="mt-2 text-[9px] font-semibold text-blue-700">
                  HealthcareAI
                </p>
                <p className="text-[8px] text-gray-400">Health report analysis</p>
              </div>

              <div className="absolute left-0 top-10 w-40 rounded-xl bg-white p-3 text-[10px] shadow-lg">
                <p className="mb-1 flex items-center gap-1 font-medium text-blue-700">
                  <ShieldCheck size={11} /> Insights ready
                </p>
                <p className="text-sm font-semibold text-gray-900">Health Summary</p>
                <p className="text-gray-500">
                  Confidence <span className="font-medium text-blue-700">92%</span>
                </p>
              </div>
            </div>
          </div>

          <div className="relative w-full">
            <div className="absolute bottom-5 left-5 top-5 border-l border-dashed border-gray-200" />

            <div className="w-full space-y-12">
              {steps.map(({ icon: Icon, title, description, content }, i) => (
                <div key={title} className="relative w-full">
                  <div className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-blue-800 text-sm font-medium text-white">
                    {i + 1}
                  </div>

                  <div className="grid w-full grid-cols-1 gap-6 pl-16 md:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.8fr)] md:gap-10">
                    <div className="flex w-full gap-4">
                      <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700 md:flex">
                        <Icon size={20} />
                      </div>

                      <div>
                        <h3 className="mb-1 font-semibold text-gray-900">{title}</h3>
                        <p className="text-sm leading-relaxed text-gray-500">
                          {description}
                        </p>
                      </div>
                    </div>

                    <div className="w-full">{content}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  )
}