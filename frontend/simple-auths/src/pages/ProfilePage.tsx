import { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import { apiFetch } from "../lib/apiFetch";

interface UserData {
  uid: string;
  name: string;
  role: string;
}

export default function ProfilePage() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [editName, setEditName] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await apiFetch("/api/v2/profile");
      if (!res) return;
      if (res.ok) {
        const data = await res.json();
        setUserData(data.user_data);
        setEditName(data.user_data.name);
      } else {
        setError("Failed to load profile");
      }
    } catch {
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!editName.trim()) {
      setError("Name cannot be empty");
      return;
    }

    try {
      setSaving(true);
      setError(null);
      setSuccess(null);

      const formData = new FormData();
      formData.append("name", editName.trim());

      const res = await apiFetch("/api/v2/profile", {
        method: "PUT",
        body: formData,
      });

      if (!res) return;

      if (res.ok) {
        const data = await res.json();
        setUserData(data.user_data);
        setEditName(data.user_data.name);
        setSuccess("Profile updated successfully!");
        setIsEditing(false);
      } else {
        const data = await res.json();
        setError(data.error || "Failed to update profile");
      }
    } catch {
      setError("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditName(userData?.name || "");
    setIsEditing(false);
    setError(null);
    setSuccess(null);
  };

  if (loading) {
    return (
      <>
        <NavBar />
        <div className="flex items-center justify-center min-h-screen bg-base-200">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      </>
    );
  }

  return (
    <>
      <NavBar />
      <div className="min-h-screen bg-base-200 pt-8">
        <div className="max-w-2xl mx-auto px-4">
          {/* Profile Header */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              {/* Avatar + Name */}
              <div className="flex items-center gap-6 mb-6">
                <div className="avatar placeholder">
                  <div className="bg-primary text-primary-content w-20 rounded-full flex items-center justify-center">
                    <span className="text-3xl">
                      {userData?.name?.charAt(0)?.toUpperCase() || "?"}
                    </span>
                  </div>
                </div>

                <div>
                  <h1 className="text-2xl font-bold">{userData?.name}</h1>
                  <div className="badge badge-outline badge-primary mt-1">
                    {userData?.role}
                  </div>
                </div>
              </div>

              <div className="divider"></div>

              {/* Alerts */}
              {error && (
                <div className="alert alert-error mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 shrink-0 stroke-current"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div className="alert alert-success mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 shrink-0 stroke-current"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{success}</span>
                </div>
              )}

              {/* Profile Info */}
              <div className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-base">
                      User ID
                    </span>
                  </label>
                  <input
                    type="text"
                    value={userData?.uid || ""}
                    className="input input-bordered w-full opacity-60"
                    disabled
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-base">
                      Name
                    </span>
                  </label>
                  {isEditing ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="input input-bordered input-primary w-full"
                        placeholder="Enter your name"
                        autoFocus
                      />
                      <button
                        className="btn btn-primary"
                        onClick={handleSave}
                        disabled={saving}
                      >
                        {saving ? (
                          <span className="loading loading-spinner loading-sm"></span>
                        ) : (
                          "Save"
                        )}
                      </button>
                      <button
                        className="btn btn-ghost"
                        onClick={handleCancel}
                        disabled={saving}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={userData?.name || ""}
                        className="input input-bordered w-full"
                        disabled
                      />
                      <button
                        className="btn btn-outline btn-primary"
                        onClick={() => {
                          setIsEditing(true);
                          setSuccess(null);
                          setError(null);
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                        Edit
                      </button>
                    </div>
                  )}
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-base">
                      Role
                    </span>
                  </label>
                  <input
                    type="text"
                    value={userData?.role || ""}
                    className="input input-bordered w-full opacity-60"
                    disabled
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
