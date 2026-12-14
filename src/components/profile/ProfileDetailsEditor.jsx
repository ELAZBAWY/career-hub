"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Save, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { auth, deleteUser, onAuthStateChanged } from "@/lib/firebase/auth";
import { createUserProfile, deleteUserProfile, getUserProfile } from "@/lib/firebase/firestore";
import { supabase } from "@/lib/supabase/client";

const empty = {
  personalContact: {},
  professionalIdentity: { skills: [] },
  workPreferences: { engagements: {} },
  experienceQualifications: { experience: [], education: {}, certification: {} },
  featuredProjects: [],
};

function Field({ label, value, onChange, type = "text" }) {
  return <label className="flex flex-col gap-1 text-[10px] font-medium text-over"><span>{label}</span><Input type={type} value={value || ""} onChange={(event) => onChange(event.target.value)} className="h-9 bg-white text-xs text-heading" /></label>;
}

export default function ProfileDetailsEditor() {
  const router = useRouter();
  const [profile, setProfile] = useState(empty);
  const [editing, setEditing] = useState("");
  const [draft, setDraft] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const avatarInputRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) return setLoading(false);
      try {
        const data = await getUserProfile(user.uid);
        const next = { ...empty, ...data, professionalIdentity: { ...empty.professionalIdentity, ...(data?.professionalIdentity || {}) }, workPreferences: { ...empty.workPreferences, ...(data?.workPreferences || {}) }, experienceQualifications: { ...empty.experienceQualifications, ...(data?.experienceQualifications || {}) } };
        setProfile(next);
        setDraft(next);
      } catch {
        setMessage("Failed to load profile details.");
      } finally {
        setLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  const begin = (section) => { setDraft(profile); setMessage(""); setEditing(section); };
  const cancel = () => { setDraft(profile); setEditing(""); };
  const save = async (section) => {
    const user = auth.currentUser;
    if (!user) return setMessage("Please login first.");
    try {
      setSaving(true);
      await createUserProfile(user.uid, { [section]: draft[section] });
      setProfile(draft);
      setEditing("");
      setMessage("Profile changes saved successfully.");
    } catch (error) {
      setMessage(error?.message || "Failed to save profile changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    const user = auth.currentUser;
    if (!user) {
      setMessage("Please login first.");
      return;
    }

    try {
      setDeleting(true);
      const savedProfile = await getUserProfile(user.uid);
      await deleteUserProfile(user.uid);

      const avatarPath = savedProfile?.personalContact?.photoPath;
      const resumePath = savedProfile?.resume?.filePath;
      if (avatarPath) {
        const { error } = await supabase.storage.from("avatars").remove([avatarPath]);
        if (error) throw error;
      }
      if (resumePath) {
        const { error } = await supabase.storage.from("resumes").remove([resumePath]);
        if (error) throw error;
      }

      await deleteUser(user);
      setProfile(empty);
      setDraft(empty);
      setDeleteOpen(false);
      // deleteUser() signs the user out immediately. Navigate explicitly from
      // this successful flow instead of waiting for an auth-state callback.
      router.replace("/register");
    } catch (error) {
      setMessage(error?.message || "Unable to delete your account. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const handleAvatarUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setMessage("Please choose a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage("Avatar must be 5MB or smaller.");
      return;
    }

    const user = auth.currentUser;
    if (!user) return setMessage("Please login first.");
    try {
      setAvatarUploading(true);
      const extension = file.name.split(".").pop().toLowerCase();
      const photoPath = `users/${user.uid}/avatar/current.${extension}`;
      const previousPath = profile.personalContact?.photoPath;
      if (previousPath && previousPath !== photoPath) await supabase.storage.from("avatars").remove([previousPath]);
      const { error } = await supabase.storage.from("avatars").upload(photoPath, file, { upsert: true, contentType: file.type });
      if (error) throw error;
      const personalContact = { ...draft.personalContact, photoPath };
      await createUserProfile(user.uid, { personalContact });
      const next = { ...profile, personalContact };
      setProfile(next);
      setDraft(next);
      setMessage("Avatar updated successfully.");
      window.dispatchEvent(new Event("careerhub:profile-updated"));
    } catch (error) {
      setMessage(error?.message || "Failed to update avatar.");
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleAvatarRemove = async () => {
    const user = auth.currentUser;
    const photoPath = profile.personalContact?.photoPath;
    if (!user || !photoPath) return;
    try {
      setAvatarUploading(true);
      const { error } = await supabase.storage.from("avatars").remove([photoPath]);
      if (error) throw error;
      const personalContact = { ...draft.personalContact, photoPath: null };
      await createUserProfile(user.uid, { personalContact });
      const next = { ...profile, personalContact };
      setProfile(next);
      setDraft(next);
      setMessage("Avatar removed successfully.");
      window.dispatchEvent(new Event("careerhub:profile-updated"));
    } catch (error) {
      setMessage(error?.message || "Failed to remove avatar.");
    } finally {
      setAvatarUploading(false);
    }
  };

  const update = (section, key, value) => setDraft((current) => ({ ...current, [section]: { ...current[section], [key]: value } }));
  const experience = draft.experienceQualifications?.experience || [];
  const projects = draft.featuredProjects || [];

  if (loading) return <section className="rounded-xl border border-gray-100 bg-white p-5"><div className="h-5 w-48 animate-pulse rounded bg-gray-100" /><div className="mt-4 h-24 animate-pulse rounded bg-gray-50" /></section>;

  return <section className="space-y-3 mb-5 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
    <div><h2 className="text-sm font-semibold text-heading">Profile details</h2><p className="mt-1 text-[10px] text-over">Edit your CareerHub profile. Changes are saved to your existing users/{auth.currentUser?.uid || "uid"} document.</p></div>
    {message && <p className="rounded-lg bg-indigo-50 px-3 py-2 text-xs text-button">{message}</p>}

    <EditableSection title="Personal & Contact" section="personalContact" editing={editing} begin={begin} cancel={cancel} save={save} saving={saving}>
      <div className="mb-3 flex flex-wrap items-center gap-2"><input ref={avatarInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleAvatarUpload} className="hidden" /><Button type="button" variant="outline" disabled={avatarUploading} onClick={() => avatarInputRef.current?.click()} className="text-xs">{avatarUploading ? "Updating avatar..." : "Replace avatar"}</Button>{draft.personalContact.photoPath && <Button type="button" variant="outline" disabled={avatarUploading} onClick={handleAvatarRemove} className="border-red-200 text-xs text-red-600">Remove avatar</Button>}</div><div className="grid gap-3 sm:grid-cols-2"><Field label="First name" value={draft.personalContact.firstName} onChange={(v) => update("personalContact", "firstName", v)} /><Field label="Last name" value={draft.personalContact.lastName} onChange={(v) => update("personalContact", "lastName", v)} /><Field label="Work email" type="email" value={draft.personalContact.workEmail} onChange={(v) => update("personalContact", "workEmail", v)} /><Field label="Phone" value={draft.personalContact.phone} onChange={(v) => update("personalContact", "phone", v)} /><Field label="Location" value={draft.personalContact.location} onChange={(v) => update("personalContact", "location", v)} /><Field label="LinkedIn" value={draft.personalContact.linkedin} onChange={(v) => update("personalContact", "linkedin", v)} /><Field label="GitHub" value={draft.personalContact.github} onChange={(v) => update("personalContact", "github", v)} /></div>
    </EditableSection>

    <EditableSection title="Professional Identity" section="professionalIdentity" editing={editing} begin={begin} cancel={cancel} save={save}>
      <div className="grid gap-3 sm:grid-cols-2"><Field label="Target role" value={draft.professionalIdentity.targetRole} onChange={(v) => update("professionalIdentity", "targetRole", v)} /><Field label="Domain" value={draft.professionalIdentity.domain} onChange={(v) => update("professionalIdentity", "domain", v)} /><Field label="Experience level" value={draft.professionalIdentity.experienceLevel} onChange={(v) => update("professionalIdentity", "experienceLevel", v)} /><Field label="Skills (comma separated)" value={(draft.professionalIdentity.skills || []).join(", ")} onChange={(v) => update("professionalIdentity", "skills", v.split(",").map((item) => item.trim()).filter(Boolean))} /></div>
      <label className="mt-3 flex flex-col gap-1 text-[10px] font-medium text-over"><span>Summary</span><textarea value={draft.professionalIdentity.summary || ""} onChange={(event) => update("professionalIdentity", "summary", event.target.value)} className="min-h-24 rounded-lg border border-gray-200 bg-white p-2 text-xs text-heading outline-none focus:border-button" /></label>
    </EditableSection>

    <EditableSection title="Work Preferences" section="workPreferences" editing={editing} begin={begin} cancel={cancel} save={save}>
      <div className="grid gap-3 sm:grid-cols-2"><Field label="Work mode" value={draft.workPreferences.workMode} onChange={(v) => update("workPreferences", "workMode", v)} /><Field label="Minimum salary" type="number" value={draft.workPreferences.minimumSalary} onChange={(v) => update("workPreferences", "minimumSalary", Number(v) || 0)} /></div>
    </EditableSection>

    <EditableSection title="Experience, Education & Certifications" section="experienceQualifications" editing={editing} begin={begin} cancel={cancel} save={save}>
      <div className="space-y-3">{experience.map((item, index) => <div key={item.id || index} className="grid gap-2 rounded-lg bg-gray-50 p-3 sm:grid-cols-2"><Field label="Title" value={item.title} onChange={(v) => { const next = [...experience]; next[index] = { ...item, title: v }; update("experienceQualifications", "experience", next); }} /><Field label="Company" value={item.company} onChange={(v) => { const next = [...experience]; next[index] = { ...item, company: v }; update("experienceQualifications", "experience", next); }} /><Field label="Period" value={item.period} onChange={(v) => { const next = [...experience]; next[index] = { ...item, period: v }; update("experienceQualifications", "experience", next); }} /><Button type="button" variant="outline" onClick={() => update("experienceQualifications", "experience", experience.filter((_, itemIndex) => itemIndex !== index))} className="self-end text-xs">Remove experience</Button></div>)}<Button type="button" variant="outline" onClick={() => update("experienceQualifications", "experience", [...experience, { id: crypto.randomUUID(), title: "", company: "", period: "" }])} className="text-xs"><Plus size={13} /> Add experience</Button><div className="grid gap-3 border-t border-gray-100 pt-3 sm:grid-cols-2"><Field label="Degree" value={draft.experienceQualifications.education?.degree} onChange={(v) => update("experienceQualifications", "education", { ...draft.experienceQualifications.education, degree: v })} /><Field label="University" value={draft.experienceQualifications.education?.university} onChange={(v) => update("experienceQualifications", "education", { ...draft.experienceQualifications.education, university: v })} /><Field label="Certification" value={draft.experienceQualifications.certification?.name} onChange={(v) => update("experienceQualifications", "certification", { ...draft.experienceQualifications.certification, name: v })} /><Field label="Credential ID" value={draft.experienceQualifications.certification?.id} onChange={(v) => update("experienceQualifications", "certification", { ...draft.experienceQualifications.certification, id: v })} /></div></div>
    </EditableSection>

    <EditableSection title="Featured Projects" section="featuredProjects" editing={editing} begin={begin} cancel={cancel} save={save}>
      <div className="space-y-3">{projects.map((project, index) => <div key={project.id || index} className="grid gap-2 rounded-lg bg-gray-50 p-3 sm:grid-cols-2"><Field label="Project name" value={project.name} onChange={(v) => { const next = [...projects]; next[index] = { ...project, name: v }; setDraft((current) => ({ ...current, featuredProjects: next })); }} /><Field label="GitHub URL" value={project.github} onChange={(v) => { const next = [...projects]; next[index] = { ...project, github: v }; setDraft((current) => ({ ...current, featuredProjects: next })); }} /><Button type="button" variant="outline" onClick={() => setDraft((current) => ({ ...current, featuredProjects: projects.filter((_, itemIndex) => itemIndex !== index) }))} className="self-end text-xs">Remove project</Button></div>)}<Button type="button" variant="outline" onClick={() => setDraft((current) => ({ ...current, featuredProjects: [...projects, { id: crypto.randomUUID(), name: "", github: "" }] }))} className="text-xs"><Plus size={13} /> Add project</Button></div>
    </EditableSection>

    <div className="rounded-lg border border-red-200 bg-red-50 p-3">
      <h3 className="text-xs font-semibold text-red-700">Danger Zone</h3>
      <p className="mt-1 text-[10px] leading-4 text-red-600">Deleting your account permanently removes your CareerHub profile, avatar, resume, and Firebase account.</p>
      <Button type="button" variant="outline" onClick={() => setDeleteOpen(true)} className="mt-3 border-red-300 text-xs text-red-700 hover:bg-red-100">Delete Account</Button>
    </div>

    {deleteOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" role="dialog" aria-modal="true" aria-labelledby="delete-account-title"><div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"><h3 id="delete-account-title" className="text-base font-bold text-heading">Delete your account?</h3><p className="mt-2 text-sm leading-6 text-content">Deleting your account will permanently remove your CareerHub account, profile information, avatar, and uploaded resume. This action cannot be undone.</p><div className="mt-5 flex justify-end gap-2"><Button type="button" variant="outline" onClick={() => setDeleteOpen(false)} disabled={deleting}>Cancel</Button><Button type="button" onClick={handleDeleteAccount} disabled={deleting} className="bg-red-600 text-white hover:bg-red-700">{deleting ? "Deleting..." : "Yes, delete account"}</Button></div></div></div>}
  </section>;
}

function EditableSection({ title, section, editing, begin, cancel, save, saving, children }) {
  const isEditing = editing === section;
  return <div className="rounded-lg border border-gray-100 bg-gray-50 p-3"><div className="flex items-center justify-between gap-3"><h3 className="text-xs font-semibold text-heading">{title}</h3>{isEditing ? <div className="flex gap-2"><Button type="button" variant="outline" onClick={cancel} disabled={saving} className="h-7 px-2 text-[10px]"><X size={12} /> Cancel</Button><Button type="button" onClick={() => save(section)} disabled={saving} className="h-7 bg-button px-2 text-[10px] text-white"><Save size={12} /> {saving ? "Saving" : "Save"}</Button></div> : <Button type="button" variant="ghost" onClick={() => begin(section)} className="h-7 px-2 text-[10px] text-button"><Pencil size={12} /> Edit</Button>}</div>{isEditing && <div className="mt-3">{children}</div>}</div>;
}
