import { useState } from "react";
import { Mail, UserPlus } from "lucide-react";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

const AddProjectMember = ({ isDialogOpen, setIsDialogOpen }) => {

  const [searchParams] = useSearchParams();

  const id = searchParams.get('id');

  const currentWorkspace = useSelector((state) => state.workspace?.currentWorkspace || null);

  const project = currentWorkspace?.projects.find((p) => p.id === id);
  const projectMembersEmails = project?.members.map((member) => member.user.email);

  const [email, setEmail] = useState('');
  const [isAdding] = useState(false);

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
            <UserPlus className="size-5 text-zinc-900 dark:text-zinc-200" /> Add Member to Project
          </h2>
          {currentWorkspace && (
            <p className="text-sm text-zinc-700 dark:text-zinc-400">
              Adding to Project: <span className="text-blue-600 dark:text-blue-400">{project.name}</span>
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
              {/* List All non project members from current workspace */}
              <select value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10 mt-1 w-full rounded border border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 text-sm placeholder-zinc-400 dark:placeholder-zinc-500 py-2 focus:outline-none focus:border-blue-500" required >
                <option value="">Select a member</option>
                {currentWorkspace?.members
                  .filter((member) => !projectMembersEmails.includes(member.user.email))
                  .map((member) => (
                    <option key={member.user.id} value={member.user.email}> {member.user.email} </option>
                  ))}
              </select>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setIsDialogOpen(false)} className="px-5 py-2 text-sm rounded border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition" >
              Cancel
            </button>
            <button type="submit" disabled={isAdding || !currentWorkspace} className="px-5 py-2 text-sm rounded bg-gradient-to-br from-blue-500 to-blue-600 hover:opacity-90 text-white disabled:opacity-50 transition" >
              {isAdding ? "Adding..." : "Add Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProjectMember;
