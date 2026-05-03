"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { Mail, Edit, Calendar } from "lucide-react";

export default function Profile() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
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

  const { user } = session;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">My Profile</h1>
      
      <div className="card bg-base-100 shadow-xl border border-base-200">
        <div className="bg-gradient-to-br from-primary/20 to-secondary/10 p-10 flex flex-col items-center border-b border-base-200">
          <div className="avatar mb-4">
            <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4 shadow-xl">
              <img src={user.image || `https://ui-avatars.com/api/?name=${user.name}`} alt={user.name} />
            </div>
          </div>
          <h2 className="text-3xl font-bold">{user.name}</h2>
          <div className="badge badge-success mt-2 font-medium p-3">Active Member</div>
        </div>
        
        <div className="card-body px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="flex items-center gap-4 p-4 bg-base-200 rounded-xl border border-base-300">
              <div className="p-3 bg-primary/10 rounded-lg text-primary">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-base-content/60 mb-1">Email Address</p>
                <p className="font-semibold text-lg">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-base-200 rounded-xl border border-base-300">
              <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-sm text-base-content/60 mb-1">Joined On</p>
                <p className="font-semibold text-lg">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Recently"}
                </p>
              </div>
            </div>
          </div>
          
          <div className="card-actions justify-center">
            <Link href="/profile/update" className="btn btn-primary btn-lg font-bold px-10">
              <Edit size={20} /> Update Information
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
