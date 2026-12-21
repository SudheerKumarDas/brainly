import { useState } from "react";

function MemoryForm({ onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    url: "",
    memoryType: "note",
    source: "",
    tags: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const memoryData = {
      ...formData,
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    onSubmit(memoryData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Memory Type */}
      <div>
        <label className="mb-2 block text-sm text-zinc-400">
          Memory Type
        </label>

        <select
          name="memoryType"
          value={formData.memoryType}
          onChange={handleChange}
          className="w-full rounded-lg border border-zinc-700 bg-[#1a1a1a] px-4 py-3 text-white outline-none focus:border-blue-500"
        >
          <option value="note">Note</option>
          <option value="social">Social Media</option>
          <option value="video">Video</option>
          <option value="audio">Audio</option>
          <option value="document">Document</option>
        </select>
      </div>

      {/* Title */}
      <div>
        <label className="mb-2 block text-sm text-zinc-400">
          Title *
        </label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Give your memory a title"
          required
          className="w-full rounded-lg border border-zinc-700 bg-[#1a1a1a] px-4 py-3 text-white outline-none focus:border-blue-500"
        />
      </div>

      {/* URL */}
      <div>
        <label className="mb-2 block text-sm text-zinc-400">
          URL
        </label>

        <input
          type="url"
          name="url"
          value={formData.url}
          onChange={handleChange}
          placeholder="https://example.com"
          className="w-full rounded-lg border border-zinc-700 bg-[#1a1a1a] px-4 py-3 text-white outline-none focus:border-blue-500"
        />
      </div>

      {/* Description */}
      <div>
        <label className="mb-2 block text-sm text-zinc-400">
          Description
        </label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Write something about this memory..."
          rows={4}
          className="w-full resize-none rounded-lg border border-zinc-700 bg-[#1a1a1a] px-4 py-3 text-white outline-none focus:border-blue-500"
        />
      </div>

      {/* Source */}
      <div>
        <label className="mb-2 block text-sm text-zinc-400">
          Source
        </label>

        <input
          type="text"
          name="source"
          value={formData.source}
          onChange={handleChange}
          placeholder="e.g. Twitter, YouTube, Google"
          className="w-full rounded-lg border border-zinc-700 bg-[#1a1a1a] px-4 py-3 text-white outline-none focus:border-blue-500"
        />
      </div>

      {/* Tags */}
      <div>
        <label className="mb-2 block text-sm text-zinc-400">
          Tags
        </label>

        <input
          type="text"
          name="tags"
          value={formData.tags}
          onChange={handleChange}
          placeholder="javascript, react, learning"
          className="w-full rounded-lg border border-zinc-700 bg-[#1a1a1a] px-4 py-3 text-white outline-none focus:border-blue-500"
        />

        <p className="mt-1 text-xs text-zinc-500">
          Separate multiple tags with commas.
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Memory"}
        </button>
      </div>

    </form>
  );
}

export default MemoryForm;
