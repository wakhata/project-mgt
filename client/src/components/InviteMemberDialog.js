import { useState } from "react";
import { Mail, UserPlus } from "lucide-react";
import { useSelector } from "react-redux";

const InviteMemberDialog = ({ isDialogOpen, setIsDialogOpen }) => {

  const currentWorkspace = useSelector((state) => state.workspace?.currentWorkspace || null);
  const [isSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    role: "org:member",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

  };

  if (!isDialogOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex max-h-dvh items-end justify-center overflow-y-auto overscroll-y-contain bg-black/20 p-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] backdrop-blur sm:items-center sm:p-6 dark:bg-black/50">
      <div className="max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-xl border border-zinc-300 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
        {/* Header */}
        <div className="mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <UserPlus className="size-5 text-zinc-900 dark:text-zinc-200" /> Invite Team Member
          </h2>
          {currentWorkspace && (
            <p className="text-sm text-zinc-700 dark:text-zinc-400">
              Inviting to workspace: <span className="text-blue-600 dark:text-blue-400">{currentWorkspace.name}</span>
            </p>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-zinc-900 dark:text-zinc-200">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400 w-4 h-4" />
              <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="Enter email address" className="pl-10 mt-1 w-full rounded border border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 text-sm placeholder-zinc-400 dark:placeholder-zinc-500 py-2 focus:outline-none focus:border-blue-500" required />
            </div>
          </div>

          {/* Role */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-900 dark:text-zinc-200">Role</label>
            <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="w-full rounded border border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 py-2 px-3 mt-1 focus:outline-none focus:border-blue-500 text-sm" >
              <option value="org:member">Member</option>
              <option value="org:admin">Admin</option>
            </select>
          </div>

          {/* Footer */}
          <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:justify-end sm:gap-3">
            <button type="button" onClick={() => setIsDialogOpen(false)} className="w-full rounded border border-zinc-300 px-5 py-2 text-sm text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:w-auto" >
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting || !currentWorkspace} className="w-full rounded bg-gradient-to-br from-blue-500 to-blue-600 px-5 py-2 text-sm text-white transition hover:opacity-90 disabled:opacity-50 sm:w-auto" >
              {isSubmitting ? "Sending..." : "Send Invitation"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InviteMemberDialog;
