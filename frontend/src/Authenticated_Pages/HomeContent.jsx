import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Stethoscope,
  Calendar,
  ArrowRight,
  Activity,
  ChevronRight,
  X,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

const HomeContent = () => {
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();

  const [diagnoses, setDiagnoses] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedDiagnosis, setSelectedDiagnosis] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_disease_endpoint}/history`,
          { withCredentials: true }
        );
        if (res.data.success) {
          setCount(res.data.count || 0);
          setDiagnoses(res.data.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch diagnosis history:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedDiagnosis(null);
      }
    };
    if (selectedDiagnosis) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedDiagnosis]);

  const latestDate = diagnoses[0]?.createdAt
    ? new Date(diagnoses[0].createdAt).toLocaleDateString()
    : "No diagnoses yet";

  const apiBase = import.meta.env.VITE_API_URL || "http://localhost:5000";

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Welcome Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Welcome back, {user?.name || "User"}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Here is a quick overview of your health diagnosis activity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/health-diagnosis")}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors shrink-0 cursor-pointer"
        >
          <Stethoscope className="w-4 h-4" />
          New Diagnosis
        </button>
      </div>

      {/* Simple Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Previous Diagnoses</p>
            <p className="text-3xl font-bold text-slate-900 mt-0.5">
              {loading ? "..." : count}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Calendar className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Last Diagnosis</p>
            <p className="text-lg font-semibold text-slate-900 mt-0.5">
              {loading ? "..." : latestDate}
            </p>
          </div>
        </div>
      </div>

      {/* Diagnosis History */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Diagnosis History
            </h2>
            {diagnoses.length > 0 && (
              <p className="text-xs text-slate-400 mt-0.5">
                Click any diagnosis to view full details
              </p>
            )}
          </div>
          {diagnoses.length > 0 && (
            <button
              type="button"
              onClick={() => navigate("/health-diagnosis")}
              className="text-sm font-medium text-blue-600 hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
            >
              Start another <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {loading ? (
          <p className="text-sm text-slate-500">Loading your diagnosis history...</p>
        ) : diagnoses.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-slate-200 rounded-lg">
            <p className="text-sm text-slate-500 mb-3">
              You haven&apos;t completed any diagnoses yet.
            </p>
            <button
              type="button"
              onClick={() => navigate("/health-diagnosis")}
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              Get your first diagnosis <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {diagnoses.map((item) => {
              const topCondition = item.possibleConditions?.[0]?.name;
              const severity = item.conditionDetails?.severity;
              const aboutText =
                item.conditionDetails?.overview || item.symptoms || "Health Diagnosis";

              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setSelectedDiagnosis(item)}
                  className="w-full text-left py-3.5 px-2.5 -mx-2.5 rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {topCondition || item.symptoms || "Health Diagnosis"}
                      </p>
                      {severity && severity !== "Unknown" && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                          {severity}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      About: {aboutText}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Diagnosis Details Modal */}
      {selectedDiagnosis && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedDiagnosis(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl border border-slate-200 w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden shadow-xl"
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-lg font-bold text-slate-900">
                    {selectedDiagnosis.possibleConditions?.[0]?.name ||
                      "Diagnosis Details"}
                  </h3>
                  {selectedDiagnosis.conditionDetails?.severity &&
                    selectedDiagnosis.conditionDetails.severity !== "Unknown" && (
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                        {selectedDiagnosis.conditionDetails.severity}
                      </span>
                    )}
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {new Date(selectedDiagnosis.createdAt).toLocaleString()}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDiagnosis(null)}
                aria-label="Close details"
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4 bg-slate-50/50">
              {/* Reported Symptoms / Uploaded Image */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Input Provided
                </p>
                <p className="text-sm text-slate-700">
                  {selectedDiagnosis.symptoms || "Analyzed from uploaded image"}
                </p>
                {selectedDiagnosis.uploadedFile?.url &&
                  selectedDiagnosis.uploadedFile?.type?.startsWith("image/") && (
                    <img
                      src={`${apiBase}${selectedDiagnosis.uploadedFile.url}`}
                      alt={selectedDiagnosis.uploadedFile.name || "Uploaded"}
                      className="mt-2 max-h-48 rounded-lg border border-slate-200 object-contain"
                    />
                  )}
              </div>

              {/* Possible Conditions */}
              {selectedDiagnosis.possibleConditions?.length > 0 && (
                <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <h4 className="font-semibold text-slate-900 text-sm">
                      Possible Conditions
                    </h4>
                  </div>
                  {selectedDiagnosis.possibleConditions.map((c, idx) => (
                    <div
                      key={idx}
                      className="border border-slate-200 rounded-lg p-3"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="font-semibold text-slate-900 text-sm">
                          {c.name}
                        </p>
                        {c.probability && (
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${
                              c.probability === "High"
                                ? "bg-red-50 text-red-600"
                                : c.probability === "Medium"
                                ? "bg-amber-50 text-amber-600"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {c.probability}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{c.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Overview */}
              {selectedDiagnosis.conditionDetails?.overview && (
                <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
                  <h4 className="font-semibold text-slate-900 text-sm">
                    Overview
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {selectedDiagnosis.conditionDetails.overview}
                  </p>

                  {selectedDiagnosis.conditionDetails.commonCauses?.length > 0 && (
                    <>
                      <p className="text-xs font-medium text-slate-700 pt-1">
                        Common Causes
                      </p>
                      <ul className="text-xs text-slate-500 list-disc list-inside space-y-0.5">
                        {selectedDiagnosis.conditionDetails.commonCauses.map(
                          (cause, i) => (
                            <li key={i}>{cause}</li>
                          )
                        )}
                      </ul>
                    </>
                  )}
                </div>
              )}

              {/* Treatment */}
              {(selectedDiagnosis.treatment?.generalCare?.length > 0 ||
                selectedDiagnosis.treatment?.medicalTreatment?.length > 0 ||
                selectedDiagnosis.treatment?.medicineInformation?.length > 0) && (
                <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
                  <h4 className="font-semibold text-slate-900 text-sm">
                    Treatment &amp; Care
                  </h4>

                  {selectedDiagnosis.treatment?.generalCare?.length > 0 && (
                    <>
                      <p className="text-xs font-medium text-slate-700">
                        General Care
                      </p>
                      <ul className="text-xs text-slate-500 list-disc list-inside space-y-0.5">
                        {selectedDiagnosis.treatment.generalCare.map((g, i) => (
                          <li key={i}>{g}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  {selectedDiagnosis.treatment?.medicalTreatment?.length > 0 && (
                    <>
                      <p className="text-xs font-medium text-slate-700 pt-1">
                        Medical Treatment
                      </p>
                      <ul className="text-xs text-slate-500 list-disc list-inside space-y-0.5">
                        {selectedDiagnosis.treatment.medicalTreatment.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  {selectedDiagnosis.treatment?.medicineInformation?.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {selectedDiagnosis.treatment.medicineInformation.map(
                        (med, i) => (
                          <div
                            key={i}
                            className="border border-slate-200 rounded-lg p-2.5"
                          >
                            <p className="font-medium text-slate-800 text-xs">
                              {med.name}
                            </p>
                            {med.purpose && (
                              <p className="text-xs text-slate-500 mt-0.5">
                                {med.purpose}
                              </p>
                            )}
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Prevention */}
              {selectedDiagnosis.prevention?.length > 0 && (
                <div className="bg-white rounded-xl border border-slate-200 p-4">
                  <h4 className="font-semibold text-slate-900 text-sm mb-1.5">
                    Prevention
                  </h4>
                  <ul className="text-xs text-slate-500 list-disc list-inside space-y-0.5">
                    {selectedDiagnosis.prevention.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* When to See a Doctor */}
              {selectedDiagnosis.whenToSeeDoctor?.length > 0 && (
                <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                  <div className="flex items-center gap-1.5 mb-1">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <h4 className="font-semibold text-red-700 text-sm">
                      When to See a Doctor
                    </h4>
                  </div>
                  <ul className="text-xs text-red-600 list-disc list-inside space-y-0.5">
                    {selectedDiagnosis.whenToSeeDoctor.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedDiagnosis.disclaimer && (
                <p className="text-[11px] text-slate-400 italic text-center">
                  {selectedDiagnosis.disclaimer}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeContent;
