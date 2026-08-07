"use client";
import { toast } from "sonner";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { gtmEvent } from "@/lib/gtm";

const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const RESIZE_MAX_DIM = 1920;
const RESIZE_QUALITY = 0.85;

async function resizeImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  if (file.type === "image/heic" || file.type === "image/heif") return file;
  if (file.type === "image/gif") return file;

  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("load failed"));
      i.src = url;
    });

    const longest = Math.max(img.width, img.height);
    const scale = Math.min(1, RESIZE_MAX_DIM / longest);
    if (scale === 1 && file.size <= MAX_PHOTO_BYTES) return file;

    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.drawImage(img, 0, 0, w, h);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", RESIZE_QUALITY),
    );
    if (!blob) return file;

    const newName = file.name.replace(/\.\w+$/, "") + ".jpg";
    return new File([blob], newName, { type: "image/jpeg" });
  } finally {
    URL.revokeObjectURL(url);
  }
}

function MailForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    website: "",
  });
  const [photos, setPhotos] = useState<{ file: File; preview: string }[]>(
    [],
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function addPhotos(rawFiles: File[]) {
    const remaining = MAX_PHOTOS - photos.length;
    if (remaining <= 0) {
      toast(`Maximum ${MAX_PHOTOS} photos.`);
      return;
    }
    const toProcess = rawFiles.slice(0, remaining);
    const accepted: { file: File; preview: string }[] = [];
    for (const f of toProcess) {
      if (!f.type.startsWith("image/")) {
        toast(`${f.name} is not an image.`);
        continue;
      }
      try {
        const resized = await resizeImage(f);
        if (resized.size > MAX_PHOTO_BYTES) {
          toast(`${f.name} is too large.`);
          continue;
        }
        accepted.push({ file: resized, preview: URL.createObjectURL(resized) });
      } catch {
        toast(`Could not process ${f.name}.`);
      }
    }
    if (accepted.length) setPhotos((prev) => [...prev, ...accepted]);
  }

  function removePhoto(index: number) {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.preview);
      return prev.filter((_, i) => i !== index);
    });
  }

  function clearPhotos() {
    setPhotos((prev) => {
      prev.forEach((p) => URL.revokeObjectURL(p.preview));
      return [];
    });
  }

  return (
    <form
      className="space-y-10"
      onSubmit={async (e) => {
        e.preventDefault();
        if (isSubmitting) return;
        setIsSubmitting(true);

        try {
          const fd = new FormData();
          fd.append("name", form.name);
          fd.append("email", form.email);
          fd.append("phone", form.phone);
          fd.append("message", form.message);
          fd.append("website", form.website);
          for (const p of photos) fd.append("photos", p.file, p.file.name);

          const res = await fetch("/api/contact", {
            method: "POST",
            body: fd,
          });

          if (res.ok) {
            const data = await res.json().catch(() => ({}));
            if (data?.lead === true) {
              gtmEvent("generate_lead", { form_location: "contact" });
            }
            setForm({
              name: "",
              email: "",
              phone: "",
              message: "",
              website: "",
            });
            clearPhotos();
            router.push("/thank-you");
            return;
          } else {
            const data = await res.json().catch(() => ({}));
            toast(data?.error ?? "Something went wrong");
          }
        } catch {
          toast("Network error, please try again.");
        } finally {
          setIsSubmitting(false);
        }
      }}
    >
      <div>
        <input
          required
          type="text"
          placeholder="Name"
          maxLength={100}
          className="w-full bg-transparent border-b border-gray-600 py-1 text-black placeholder-gray-500 focus:outline-none focus:border-black"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      <div>
        <input
          required
          type="email"
          placeholder="Email"
          maxLength={200}
          className="w-full bg-transparent border-b border-gray-600 py-1 text-black placeholder-gray-500 focus:outline-none focus:border-black"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>

      <div>
        <input
          required
          type="tel"
          placeholder="Phone"
          maxLength={30}
          className="w-full bg-transparent border-b border-gray-600 py-1 text-black placeholder-gray-500 focus:outline-none focus:border-black"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
      </div>

      <div>
        <textarea
          required
          placeholder="Message"
          maxLength={5000}
          className="w-full bg-transparent border-b border-gray-600 py-1 text-black placeholder-gray-500 focus:outline-none focus:border-black resize-y min-h-28 max-h-64"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      <div>
        <label className="block">
          <span className="block text-sm text-gray-600 mb-2">
            Photos (optional, max {MAX_PHOTOS})
          </span>
          <span className="inline-block border border-gray-600 text-gray-700 px-4 py-2 text-sm uppercase cursor-pointer hover:bg-black hover:text-white hover:border-black transition duration-300">
            {photos.length === 0 ? "Attach photos" : "Add more"}
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={async (e) => {
              const list = Array.from(e.target.files ?? []);
              e.target.value = "";
              await addPhotos(list);
            }}
          />
        </label>

        {photos.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-3">
            {photos.map((p, i) => {
              const isPreviewable =
                p.file.type !== "image/heic" && p.file.type !== "image/heif";
              return (
                <li
                  key={`${p.file.name}-${i}`}
                  className="relative w-24 h-24 border border-gray-300 bg-gray-100 overflow-hidden group"
                >
                  {isPreviewable ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.preview}
                      alt={p.file.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-gray-500 uppercase">
                      {p.file.name.split(".").pop()}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => removePhoto(i)}
                    aria-label={`Remove ${p.file.name}`}
                    className="absolute top-1 right-1 w-6 h-6 flex items-center justify-center bg-black/70 text-white text-sm leading-none rounded-full opacity-0 group-hover:opacity-100 transition cursor-pointer hover:bg-black"
                  >
                    ×
                  </button>
                  <span className="absolute bottom-0 inset-x-0 bg-black/50 text-white text-[10px] px-1 py-0.5 text-center">
                    {Math.round(p.file.size / 1024)} KB
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          opacity: 0,
        }}
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full border border-black text-black py-3 text-lg font-medium hover:bg-black hover:text-white transition uppercase duration-400 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-black"
      >
        {isSubmitting ? "Sending..." : "Get a Free Quote"}
      </button>

      <p className="text-sm text-gray-600 text-center -mt-6">
        By clicking the button, you agree to the processing of personal data.
      </p>
    </form>
  );
}

export default MailForm;
