"use client";

import { useSession, authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function UpdateProfile() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isPending) {
      if (!session) {
        router.push("/login");
      } else {
        setName(session.user.name || "");
        setImage(session.user.image || "");
      }
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    await authClient.updateUser({
      name: name,
      image: image,
    }, {
      onSuccess: () => {
        toast.success("Profile updated successfully!");
        setTimeout(() => router.push("/profile"), 1000);
      },
      onError: (ctx) => {
        toast.error(ctx.error.message || "Failed to update profile");
        setLoading(false);
      }
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Toaster position="top-center" />
      <Link href="/profile" className="btn btn-ghost mb-6 -ml-4">
        <ArrowLeft size={20} /> Back to Profile
      </Link>

      <div className="card bg-base-100 shadow-xl border border-base-200">
        <div className="card-body px-8 pt-8 pb-8">
          <h1 className="text-3xl font-bold mb-2">Update Information</h1>
          <p className="text-base-content/60 mb-6">Change your display name and profile picture.</p>
          
          <form onSubmit={handleUpdate} className="flex flex-col gap-6">
            <div className="form-control">
              <label className="label"><span className="label-text text-lg">Full Name</span></label>
              <input
                required
                type="text"
                placeholder="Enter your new name"
                className="input input-bordered input-lg w-full"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text text-lg">Photo URL</span></label>
              <input
                type="url"
                placeholder="Enter a new photo URL"
                className="input input-bordered input-lg w-full"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>
            
            {image && (
              <div className="mt-2 p-4 bg-base-200 rounded-xl">
                <p className="text-sm text-base-content/60 mb-3">Image Preview:</p>
                <div className="avatar">
                  <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    <img 
                      src={image} 
                      alt="Profile preview" 
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(name);
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            <button 
              type="submit" 
              className="btn btn-primary btn-lg mt-4 w-full md:w-auto self-start font-bold"
              disabled={loading}
            >
              {loading ? <span className="loading loading-spinner"></span> : <Save size={20} />} Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
