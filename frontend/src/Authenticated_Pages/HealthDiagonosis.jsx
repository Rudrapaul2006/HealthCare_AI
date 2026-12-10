import React, { useState } from "react";
import { Stethoscope, Upload, FileText, X, CheckCircle2, Lightbulb, ShieldCheck, Info, HeartPulse, Image as ImageIcon, Pill, AlertTriangle, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";

const HealthDiagnosis = () => {
  let [file, setFile] = useState(null)
  let [symptoms, setSymptoms] = useState("")
  let [loading, setLoading] = useState(false)
  let [result, setResult] = useState(null)

  // handleFile :
  let handleFile = (e) => {
    let selected = e.target.files?.[0]

    if (!selected) return

    setFile({
      file: selected,
      name: selected.name,
      size: (selected.size / (1024 * 1024)).toFixed(2),
      preview: URL.createObjectURL(selected),
    })

    // Reset input value so the same file can be re-selected after removal
    e.target.value = ""
  }

  let canSubmit = Boolean(file || symptoms.trim())

  let handleUploadDiagnosis = async () => {
    if (!canSubmit || loading) return

    try {
      setLoading(true)
      const formData = new FormData()
      if (file?.file) {
        formData.append("image", file.file)
      }
      formData.append("symptoms", symptoms || "")

      let res = await axios.post(
        `${import.meta.env.VITE_disease_endpoint}/diagonosis`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      )

      if (res.data.success) {
        setResult(res.data.data)
        toast.success(res.data.message || "Diagnosis generated successfully")
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-3 sm:p-6">
      <div className="max-w-9xl mx-auto">

        <div className="flex items-start gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <Stethoscope className="w-7 h-7 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Health Diagnosis</h1>
            <p className="text-slate-500 mt-1">
              Upload your health report, image or describe your symptoms and get an
              AI-powered analysis with possible diagnosis, treatment plan and recommendations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-6">

          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="font-semibold text-slate-900">Upload Your Report / Image</h2>
              <p className="text-sm text-slate-500 mt-1 mb-4">
                You can upload a medical report, skin image, or any relevant health document.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <label
                  htmlFor="file-upload"
                  className={`flex-1 flex items-center justify-center gap-2 font-medium rounded-lg py-2.5 px-4 transition-colors ${
                    file || loading
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                  }`}
                >
                  <Upload className="w-4 h-4" />
                  {file ? "File Selected" : "Upload Image / Report"}
                </label>

                <input
                  id="file-upload"
                  type="file"
                  accept="image/*,.pdf"
                  disabled={Boolean(file) || loading}
                  className="hidden"
                  onChange={handleFile}
                />
              </div>

              {/* Description */}
              <div className="mb-4">
                <label className="text-sm font-medium text-slate-700 mb-1.5 block"> Describe your symptoms </label>

                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe your symptoms — when they started, how severe, anything that makes them better or worse..."
                  rows={3}
                  className="w-full border border-slate-200 rounded-lg p-3 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Drop zone */}
              <div className="border-2 border-dashed border-slate-200 rounded-lg min-h-[160px] flex items-center justify-center p-6">
                {!file ? <p className="text-sm text-slate-400"> Upload file </p> :
                  <div className="w-full max-w-md bg-white border border-slate-200 rounded-lg p-3 flex items-center gap-3 shadow-sm">
                    <img
                      src={file.preview}
                      alt={file.name}
                      className="w-14 h-14 rounded-md object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{file.name}</p>
                      <p className="text-xs text-slate-400">{file.size} MB</p>
                      <p className="text-xs text-green-600 flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        File uploaded successfully
                      </p>
                    </div>
                    <button
                      onClick={() => setFile(null)}
                      className="text-slate-400 hover:text-slate-600 shrink-0"
                      aria-label="Remove file"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                }
              </div>

              {/* Example uploads */}
              <div className="mt-6">
                <div className="flex items-center gap-2 mb-1">
                  <Lightbulb className="w-4 h-4 text-blue-500" />
                  <h3 className="font-semibold text-slate-900 text-sm">Example Uploads</h3>
                </div>
                <p className="text-xs text-slate-400 mb-3">
                  You can upload any of the following for better results:
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { icon: FileText, title: "Medical Report", subtitle: "Blood test, MRI, X-ray, etc." },
                    { icon: ImageIcon, title: "Skin Image", subtitle: "Rash, allergy, infection, etc." },
                    { icon: Pill, title: "Prescription", subtitle: "Current or past" },
                    { icon: FileText, title: "Symptom Details", subtitle: "Text description" },
                  ].map(({ icon: Icon, title, subtitle }) => (
                    <div
                      key={title}
                      className="border border-slate-200 rounded-lg p-3 flex flex-col items-center text-center gap-2"
                    >
                      <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-blue-500" />
                      </div>
                      <p className="text-sm font-medium text-slate-800">{title}</p>
                      <p className="text-xs text-slate-400">{subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleUploadDiagnosis}
                disabled={!canSubmit || loading}
                className="mt-6 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:cursor-not-allowed disabled:hover:bg-slate-200 text-white font-medium rounded-lg py-3 transition-colors"
              >
                <HeartPulse className="w-4 h-4" />
                {loading ? "Analyzing..." : "Upload & Get Diagnosis"}
              </button>
            </div>
          </div>

          {/* RIGHT SIDEBAR — sticky + scrollable so long results don't stretch the page */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:overflow-y-auto lg:pr-1">
            {!result ? (
              <>
                <div className="bg-white rounded-xl border border-slate-200 p-6 relative">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center absolute top-5 right-5">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-3">Why Use AI Diagnosis?</h3>
                  <ul className="space-y-2">
                    {["Fast & accurate analysis", "Get possible conditions", "Personalized treatment plan", "Medicine & store suggestions"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-green-50 border border-green-100 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldCheck className="w-5 h-5 text-green-600" />
                    <h3 className="font-semibold text-green-800 text-sm">Your Privacy Matters</h3>
                  </div>
                  <p className="text-sm text-green-700">
                    Your data is secure and confidential. We do not store or share your information with any third party
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <Info className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-slate-900 text-sm">Important Note</h3>
                  </div>
                  <p className="text-sm text-slate-500">
                    This tool is for informational purposes only and does not replace
                    professional medical advice. Please consult a qualified healthcare
                    provider for proper diagnosis and treatment.
                  </p>
                </div>

                <p className="text-center text-sm text-blue-500 italic flex items-center justify-center gap-1.5">
                  <HeartPulse className="w-4 h-4" />
                  Better insights for a healthier you
                </p>
              </>
            ) : (
              <>
                {/* Possible Conditions */}
                <div className="bg-white rounded-xl border border-slate-200 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                    <h3 className="font-bold text-slate-900 text-lg">Possible Conditions</h3>
                  </div>
                  <div className="flex flex-col gap-3">
                    {result.possibleConditions?.map((c, i) => (
                      <div key={i} className="border border-slate-200 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-slate-900 text-md">{c.name}</p>
                          <span className={`text-sm font-medium px-2 py-0.5 rounded-full shrink-0 ml-2 ${
                            c.probability === "High" ? "bg-red-50 text-red-600" :
                            c.probability === "Medium" ? "bg-amber-50 text-amber-600" :
                            "bg-slate-100 text-slate-500"
                          }`}>
                            <span className="text-md">{c.probability}</span>
                          </span>
                        </div>
                        <p className="text-sm text-slate-500">{c.description}</p>
                        {c.symptomsMatched?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {c.symptomsMatched.map((s, j) => (
                              <span key={j} className="text-sm bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                                {s}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Overview */}
                <div className="bg-white rounded-xl border border-slate-200 p-5">
                  <h3 className="font-bold text-slate-900 text-lg mb-2">Overview</h3>
                  <p className="text-sm text-slate-600 mb-3">{result.conditionDetails?.overview}</p>

                  <p className="text-md font-medium text-slate-700 mb-1">Common Causes</p>
                  <ul className="text-sm text-slate-500 list-disc list-inside space-y-0.5 mb-3">
                    {result.conditionDetails?.commonCauses?.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>

                  <p className="text-md font-medium text-slate-700 mb-1">Symptoms</p>
                  <ul className="text-sm text-slate-500 list-disc list-inside space-y-0.5">
                    {result.conditionDetails?.symptoms?.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>

                {/* Treatment */}
                <div className="bg-white rounded-xl border border-slate-200 p-5">
                  <h3 className=" text-slate-900 font-bold text-lg mb-2">Treatment</h3>

                  <p className="text-md font-medium text-slate-700 mb-1">General Care</p>
                  <ul className="text-sm text-slate-500 list-disc list-inside space-y-0.5 mb-3">
                    {result.treatment?.generalCare?.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>

                  <p className="text-md font-medium text-slate-700 mb-1">Medical Treatment</p>
                  <ul className="text-sm text-slate-500 list-disc list-inside space-y-0.5 mb-3">
                    {result.treatment?.medicalTreatment?.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>

                  {result.treatment?.medicineInformation?.length > 0 && (
                    <div className="flex flex-col gap-2">
                      {result.treatment.medicineInformation.map((m, i) => (
                        <div key={i} className="border border-slate-200 rounded-lg p-2.5">
                          <p className="font-medium text-slate-800 text-md">{m.name}</p>
                          <p className="mt-1 text-sm text-slate-500">{m.purpose}</p>
                          {m.precautions?.length > 0 && (
                            <p className="text-sm text-amber-600 mt-1">⚠ {m.precautions.join(", ")}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Prevention */}
                {result.prevention?.length > 0 && (
                  <div className="bg-white rounded-xl border border-slate-200 p-5">
                    <h3 className="font-semibold text-slate-900 text-md mb-2">Prevention</h3>
                    <ul className="text-sm text-slate-500 list-disc list-inside space-y-0.5">
                      {result.prevention.map((p, i) => <li key={i}>{p}</li>)}
                    </ul>
                  </div>
                )}

                {/* When to see a doctor */}
                {result.whenToSeeDoctor?.length > 0 && (
                  <div className="bg-red-50 border border-red-100 rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-1.5">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <h3 className="font-semibold text-red-700 text-md">When to See a Doctor</h3>
                    </div>
                    <ul className="text-sm text-red-600 list-disc list-inside space-y-0.5">
                      {result.whenToSeeDoctor.map((w, i) => <li key={i}>{w}</li>)}
                    </ul>
                  </div>
                )}

                {/* Medicine links */}
                {result.medicineLinks?.length > 0 && (
                  <div className="bg-white rounded-xl border border-slate-200 p-5">
                    <h3 className="font-semibold text-slate-900 text-md mb-2">Helpful Links</h3>
                    <ul className="text-sm space-y-1">
                      {result.medicineLinks.map((l, i) => (
                        <li key={i}>
                          <a href={l.url} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                            {l.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* <p className="text-xs text-slate-400 italic px-1">{result.disclaimer}</p> */}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HealthDiagnosis;