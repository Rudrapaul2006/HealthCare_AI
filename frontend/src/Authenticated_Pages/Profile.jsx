import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { setUser } from "../Redux/userSlice";
import { User, Mail, Phone, Calendar, Activity, Save, LogOut } from "lucide-react";

const Profile = () => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [phoneNo, setPhoneNo] = useState(user?.phoneNo || "");
  const [saving, setSaving] = useState(false);
  const [diagnosisCount, setDiagnosisCount] = useState(0);

  useEffect(() => {
    setName(user?.name || "");
    setPhoneNo(user?.phoneNo || "");
  }, [user]);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_disease_endpoint}/history`,
          { withCredentials: true }
        );
        if (res.data.success) {
          setDiagnosisCount(res.data.count || 0);
        }
      } catch (error) {
        console.error("Failed to fetch diagnosis count:", error);
      }
    };

    fetchCount();
  }, []);

  const hasChanges =
    name.trim() !== (user?.name || "").trim() ||
    phoneNo.trim() !== (user?.phoneNo || "").trim();

  const handleSave = async (e) => {
    e.preventDefault();
    if (!hasChanges || saving) return;
    if (!name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    try {
      setSaving(true);
      const res = await axios.put(
        `${import.meta.env.VITE_user_endpoint}/update-profile`,
        { name: name.trim(), phoneNo: phoneNo.trim() },
        { withCredentials: true }
      );

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message || "Profile updated");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_user_endpoint}/logout`,
        { withCredentials: true }
      );
      if (res.data.success) {
        localStorage.removeItem("token");
        toast.success(res.data.message);
        dispatch(setUser(null));
        navigate("/");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const avatarSrc =
    user?.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.name || "User"
    )}&background=2563eb&color=ffffff&size=128`;

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "—";

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src={avatarSrc}
            alt={user?.name || "Profile"}
            referrerPolicy="no-referrer"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-blue-100 shrink-0"
          />
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 truncate">
              {user?.name || "User"}
            </h1>
            <p className="text-sm text-slate-500 truncate">{user?.email}</p>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Member since {memberSince}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center justify-center gap-2 text-sm font-medium text-red-600 border border-red-200 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors cursor-pointer shrink-0"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Diagnoses</p>
            <p className="text-xl font-bold text-slate-900">{diagnosisCount}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5 text-blue-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500">Account Email</p>
            <p className="text-sm font-medium text-slate-900 truncate">
              {user?.email || "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Edit Profile Form */}
      <form
        onSubmit={handleSave}
        className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-4"
      >
        <h2 className="text-lg font-semibold text-slate-900">
          Profile Information
        </h2>

        <div>
          <label className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
            <User className="w-4 h-4 text-slate-400" />
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Mail className="w-4 h-4 text-slate-400" />
            Email Address
          </label>
          <input
            type="email"
            value={user?.email || ""}
            disabled
            className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-slate-500 cursor-not-allowed"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Phone className="w-4 h-4 text-slate-400" />
            Phone Number
          </label>
          <input
            type="tel"
            value={phoneNo}
            onChange={(e) => setPhoneNo(e.target.value)}
            placeholder="Enter your phone number (optional)"
            className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={!hasChanges || saving}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-medium px-5 py-2.5 rounded-lg transition-colors ${
              !hasChanges || saving
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
            }`}
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
