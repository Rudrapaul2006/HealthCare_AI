import React from 'react'
import { FileUp, HeartPulse, ShieldCheck, Clock, MessageCircle, Bell, Stethoscope, Star, Pill, ExternalLink,
} from 'lucide-react'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

const cardCls =
  'group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-md'

const iconWrapCls =
  'mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition group-hover:bg-blue-100'

const previewCls = 'mt-4 rounded-lg bg-blue-50 p-3 text-xs'
const headingCls = 'mb-1.5 font-medium text-blue-900'

let features = [
  {
    icon: FileUp,
    title: 'AI Health Report Analysis',
    description:
      'Upload your health report and get clear AI-powered insights about important health indicators.',
    preview: (
      <div className={`${previewCls} space-y-2`}>
        <p className={headingCls}>Health Report</p>
        <div className="h-2 w-full rounded-full bg-blue-200">
          <div className="h-2 w-[85%] rounded-full bg-blue-600" />
        </div>
        <p className="text-blue-700">Analysis complete: 92%</p>
      </div>
    ),
  },
  {
    icon: HeartPulse,
    title: 'Personalized Health Guidance',
    description:
      'Get wellness recommendations, healthy habits, and prevention tips based on your health details.',
    preview: (
      <div className={previewCls}>
        <p className={headingCls}>Wellness Guide</p>
        <ul className="space-y-0.5 text-blue-700">
          <li>• Stay hydrated</li>
          <li>• Maintain a balanced diet</li>
          <li>• Get regular exercise</li>
        </ul>
      </div>
    ),
  },
  {
    icon: Stethoscope,
    title: 'Health Resources',
    description:
      'Find relevant health resources and care suggestions to support your wellness journey.',
    preview: (
      <div className={`${previewCls} flex items-center gap-2`}>
        
        <div>
          <p className={headingCls}>Health Checkup</p>
          <p className="text-blue-700">Recommended</p>
          <div className="flex items-center gap-0.5 text-amber-500">
            <Star size={10} fill="currentColor" />
            <span className="text-[10px] text-blue-800">4.8</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: Clock,
    title: 'Health History Tracking',
    description:
      'Track health records and monitor changes in your wellness progress over time.',
    preview: (
      <div className={previewCls}>
        <p className={headingCls}>Health History</p>
        <svg viewBox="0 0 200 50" className="h-10 w-full">
          <polyline
            points="0,35 40,20 80,28 120,10 160,18 200,5"
            fill="none"
            stroke="#2563eb"
            strokeWidth="2"
          />
        </svg>
        <div className="mt-1 flex justify-between text-[10px] text-blue-600">
          <span>May 1</span>
          <span>May 15</span>
          <span>Jun 1</span>
          <span>Jun 15</span>
        </div>
      </div>
    ),
  },
  {
    icon: MessageCircle,
    title: 'AI Health Assistant',
    description:
      'Chat with HealthcareAI for general wellness questions and helpful health guidance.',
    preview: (
      <div className={`${previewCls} space-y-1`}>
        <p className="text-blue-900">
          <span className="font-medium">You:</span> How can I improve my sleep?
        </p>
        <p className="text-blue-700">
          <span className="font-medium">HealthcareAI:</span> A regular sleep
          schedule, reduced screen time, and relaxation can help...
        </p>
      </div>
    ),
  },

  {
    icon: Pill,
    title: 'Medicine & Pharmacy Links',
    description:
      'Get direct links to trusted online pharmacies to order your prescribed medicines quickly.',
    preview: (
      <div className={`${previewCls} space-y-2`}>
        <div className="flex items-center justify-between">
          <p className={headingCls}>Paracetamol 500mg</p>
          <a
            href="#"
            className="flex items-center gap-1 text-blue-700 hover:underline"
          >
            Buy now <ExternalLink size={10} />
          </a>
        </div>
        <div className="flex items-center justify-between">
          <p className={headingCls}>Vitamin D3</p>
          <a
            href="#"
            className="flex items-center gap-1 text-blue-700 hover:underline"
          >
            Buy now <ExternalLink size={10} />
          </a>
        </div>
      </div>
    ),
  },
]

const FeaturesSection = () => {
  
  return (
    <>
      <Navbar />

      <section className="w-full bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-3 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
                Everything You Need for <br />
                <span className="text-blue-700">Better Health</span> 💙
              </h2>

              <p className="max-w-md text-gray-500">
                HealthcareAI combines intelligent technology with simple health
                insights to help you make informed wellness decisions.
              </p>
            </div>

            <div className="mx-auto flex h-64 w-64 items-center justify-center rounded-full bg-blue-50">
              <HeartPulse size={100} className="animate-heartbeat text-blue-600" />
            </div>
          </div>

          <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description, preview }) => (
              <div key={title} className={cardCls}>
                <div className={iconWrapCls}>
                  <Icon size={18} />
                </div>

                <h3 className="mb-1 font-semibold text-gray-900">{title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {description}
                </p>

                {preview}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default FeaturesSection