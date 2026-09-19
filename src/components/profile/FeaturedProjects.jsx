"use client";

import { useEffect, useState } from "react";
import {
  GitBranch,
  ExternalLink,
  Plus,
  Pencil,
  Trash2,
  X,
  Check,
} from "lucide-react";

import { auth, onAuthStateChanged } from "@/lib/firebase/auth";

import { createUserProfile, getUserProfile } from "@/lib/firebase/firestore";

export default function FeaturedProjects() {
  const [projects, setProjects] = useState([]);

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [github, setGithub] = useState("");
  const [demo, setDemo] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const profile = await getUserProfile(user.uid);

        setProjects(profile?.featuredProjects || []);
      } catch (error) {
        console.error("Failed to load projects:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setSkills([]);
    setSkillInput("");
    setGithub("");
    setDemo("");
    setEditingId(null);
    setEditing(false);
    setMessage("");
    setMessageType("");
  };

  const handleAddProject = () => {
    resetForm();
    setEditing(true);
  };

  const handleEditProject = (project) => {
    setName(project.name || "");
    setDescription(project.description || "");
    setSkills(project.skills || []);
    setSkillInput("");
    setGithub(project.github || "");
    setDemo(project.demo || "");
    setEditingId(project.id);
    setMessage("");
    setMessageType("");
    setEditing(true);
  };

  const handleAddSkill = () => {
    const newSkill = skillInput.trim();

    if (!newSkill) return;

    const exists = skills.some(
      (skill) => skill.toLowerCase() === newSkill.toLowerCase(),
    );

    if (exists) {
      setMessage("This skill already exists.");
      setMessageType("error");
      return;
    }

    setSkills((currentSkills) => [...currentSkills, newSkill]);

    setSkillInput("");
    setMessage("");
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills((currentSkills) =>
      currentSkills.filter((skill) => skill !== skillToRemove),
    );
  };

  const handleSaveProject = async () => {
    const user = auth.currentUser;

    if (!user) {
      setMessage("Please login first.");
      setMessageType("error");
      return;
    }

    if (!name.trim()) {
      setMessage("Please enter the project name.");
      setMessageType("error");
      return;
    }

    if (!description.trim()) {
      setMessage("Please enter the project description.");
      setMessageType("error");
      return;
    }

    if (skills.length === 0) {
      setMessage("Please add at least one skill.");
      setMessageType("error");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const projectData = {
        id: editingId || crypto.randomUUID(),
        name: name.trim(),
        description: description.trim(),
        skills,
        github: github.trim(),
        demo: demo.trim(),
      };

      let updatedProjects;

      if (editingId) {
        updatedProjects = projects.map((project) =>
          project.id === editingId ? projectData : project,
        );
      } else {
        updatedProjects = [...projects, projectData];
      }

      await createUserProfile(user.uid, {
        featuredProjects: updatedProjects,
      });

      setProjects(updatedProjects);
      resetForm();

      setMessage(
        editingId
          ? "Project updated successfully."
          : "Project added successfully.",
      );
      setMessageType("success");
    } catch (error) {
      console.error("Failed to save project:", error);

      setMessage("Failed to save project.");
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (projectId) => {
    const user = auth.currentUser;

    if (!user) {
      setMessage("Please login first.");
      setMessageType("error");
      return;
    }

    try {
      const updatedProjects = projects.filter(
        (project) => project.id !== projectId,
      );

      await createUserProfile(user.uid, {
        featuredProjects: updatedProjects,
      });

      setProjects(updatedProjects);

      setMessage("Project deleted successfully.");
      setMessageType("success");
    } catch (error) {
      console.error("Failed to delete project:", error);

      setMessage("Failed to delete project.");
      setMessageType("error");
    }
  };

  return (
    <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-medium text-heading">
            Featured Projects & Open Source
          </h2>

          <p className="mt-1 text-[8px] text-over">
            Selected work, open-source contributions, and technical projects
          </p>
        </div>

        {!editing && (
          <button
            type="button"
            onClick={handleAddProject}
            className="flex items-center gap-1 text-[8px] text-button transition hover:opacity-70"
          >
            <Plus size={11} />
            Add Project
          </button>
        )}
      </div>

      {/* Message */}
      {message && (
        <div
          className={`mt-4 rounded-lg border px-3 py-2 text-[9px] font-medium ${
            messageType === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-600"
          }`}
        >
          {message}
        </div>
      )}

      {/* Add / Edit Form */}
      {editing && (
        <div className="mt-5 rounded-lg border border-gray-100 bg-gray-50 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-medium text-heading">
              {editingId ? "Edit Project" : "Add New Project"}
            </h3>

            <button
              type="button"
              onClick={resetForm}
              disabled={saving}
              className="text-over transition hover:text-red-500 disabled:opacity-50"
              aria-label="Close project form"
            >
              <X size={13} />
            </button>
          </div>

          {/* Project Name */}
          <div className="mt-4">
            <label className="text-[8px] font-medium text-over">
              Project Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. CareerHub"
              className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-[9px] text-heading outline-none transition focus:border-button"
            />
          </div>

          {/* Description */}
          <div className="mt-3">
            <label className="text-[8px] font-medium text-over">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your project..."
              rows={3}
              className="mt-1 w-full resize-none rounded-md border border-gray-200 bg-white px-3 py-2 text-[9px] leading-4 text-heading outline-none transition focus:border-button"
            />
          </div>

          {/* Skills */}
          <div className="mt-3">
            <label className="text-[8px] font-medium text-over">
              Skills / Technologies
            </label>

            <div className="mt-1 flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                placeholder="e.g. React"
                className="min-w-0 flex-1 rounded-md border border-gray-200 bg-white px-3 py-2 text-[9px] text-heading outline-none transition focus:border-button"
              />

              <button
                type="button"
                onClick={handleAddSkill}
                className="flex items-center gap-1 rounded-md bg-button px-3 py-2 text-[9px] font-medium text-white transition hover:opacity-90"
              >
                <Plus size={10} />
                Add
              </button>
            </div>

            {skills.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[8px] text-heading"
                  >
                    {skill}

                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-gray-400 transition hover:text-red-500"
                      aria-label={`Remove ${skill}`}
                    >
                      <X size={9} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* GitHub */}
          <div className="mt-3">
            <label className="text-[8px] font-medium text-over">
              GitHub URL
            </label>

            <input
              type="url"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              placeholder="https://github.com/username/project"
              className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-[9px] text-heading outline-none transition focus:border-button"
            />
          </div>

          {/* Live Demo */}
          <div className="mt-3">
            <label className="text-[8px] font-medium text-over">
              Live Demo URL
            </label>

            <input
              type="url"
              value={demo}
              onChange={(e) => setDemo(e.target.value)}
              placeholder="https://example.com"
              className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-[9px] text-heading outline-none transition focus:border-button"
            />
          </div>

          {/* Form Actions */}
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={resetForm}
              disabled={saving}
              className="rounded-md bg-white px-3 py-2 text-[9px] font-medium text-heading transition hover:bg-gray-100 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSaveProject}
              disabled={saving}
              className="flex items-center gap-1 rounded-md bg-button px-3 py-2 text-[9px] font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Check size={10} />

              {saving
                ? "Saving..."
                : editingId
                  ? "Save Changes"
                  : "Save Project"}
            </button>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="h-44 animate-pulse rounded-lg bg-gray-100" />
          <div className="h-44 animate-pulse rounded-lg bg-gray-100" />
        </div>
      )}

      {/* Empty State */}
      {!loading && !editing && projects.length === 0 && (
        <div className="mt-5 rounded-lg bg-gray-50 p-8 text-center">
          <GitBranch size={22} className="mx-auto text-gray-400" />

          <p className="mt-2 text-[10px] font-medium text-heading">
            No projects added yet.
          </p>

          <p className="mt-1 text-[8px] text-over">
            Showcase your best work and technical projects.
          </p>

          <button
            type="button"
            onClick={handleAddProject}
            className="mt-3 inline-flex items-center gap-1 rounded-md bg-button px-3 py-2 text-[9px] font-medium text-white transition hover:opacity-90"
          >
            <Plus size={10} />
            Add Project
          </button>
        </div>
      )}

      {/* Projects */}
      {!loading && projects.length > 0 && (
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-lg border border-gray-100 bg-gray-50 p-3 transition hover:border-[#dcd9ff] hover:bg-white"
            >
              {/* Project Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-heading">
                    <GitBranch size={15} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-[10px] font-medium text-heading">
                      {project.name}
                    </h3>

                    <p className="text-[8px] text-over">Open Source Project</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEditProject(project)}
                    className="shrink-0 text-over transition hover:text-button"
                    aria-label={`Edit ${project.name}`}
                  >
                    <Pencil size={11} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteProject(project.id)}
                    className="shrink-0 text-over transition hover:text-red-500"
                    aria-label={`Delete ${project.name}`}
                  >
                    <Trash2 size={11} />
                  </button>
                </div>
              </div>

              {/* Description */}
              <p className="mt-3 text-[9px] leading-4 text-content">
                {project.description}
              </p>

              {/* Tags */}
              {project.skills?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-white px-2 py-1 text-[8px] text-heading"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {/* Links */}
              {(project.github || project.demo) && (
                <div className="mt-3 flex items-center gap-3 border-t border-gray-200 pt-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[8px] font-medium text-button transition hover:opacity-70"
                    >
                      <GitBranch size={10} />
                      Github
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[8px] font-medium text-button transition hover:opacity-70"
                    >
                      <ExternalLink size={10} />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
