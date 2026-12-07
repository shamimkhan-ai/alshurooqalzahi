"use client";

import { useCallback, useEffect, useState } from "react";
import { Copy, Loader2, Upload } from "lucide-react";

type Asset = { id: string; fileUrl: string; alt: string; sizeBytes: number; createdAt: string };

export function MediaLibrary() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/upload", { cache: "no-store" });
    if (res.ok) setAssets(await res.json());
  }, []);
  useEffect(() => { load(); }, [load]);

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", "image");
      fd.append("alt", file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      if (!res.ok) setMsg(`Failed: ${file.name}`);
    }
    setBusy(false);
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-navy">Media Library</h1>
          <p className="text-sm text-slate-500">Upload optimised JPEG/WebP photography (recommended ≤ 400 KB each). Copy the URL into services, projects or banners.</p>
        </div>
        <label className="btn-primary cursor-pointer">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} Upload images
          <input type="file" multiple accept="image/*" className="sr-only" onChange={(e) => upload(e.target.files)} />
        </label>
      </div>
      {msg && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{msg}</p>}
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {assets.map((a) => (
          <li key={a.id} className="overflow-hidden rounded-lg bg-white shadow-card ring-1 ring-slate-100">
            <img src={a.fileUrl} alt={a.alt} className="aspect-[4/3] w-full object-cover" />
            <div className="flex items-center justify-between gap-2 p-2 text-xs">
              <span className="truncate text-slate-600">{a.alt}</span>
              <button onClick={() => navigator.clipboard.writeText(a.fileUrl)} aria-label="Copy URL" className="rounded p-1 text-brand-blue hover:bg-brand-blue-light"><Copy className="h-3.5 w-3.5" /></button>
            </div>
          </li>
        ))}
        {assets.length === 0 && <li className="col-span-full py-10 text-center text-sm text-slate-400">No images uploaded yet.</li>}
      </ul>
    </div>
  );
}
