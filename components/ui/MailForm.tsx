"use client";
import { toast } from "sonner";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { gtmEvent } from "@/lib/gtm";

function MailForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    website: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <form
      className="space-y-10"
      onSubmit={async (e) => {
        e.preventDefault();
        if (isSubmitting) return;
        setIsSubmitting(true);

        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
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
          className="w-full bg-transparent border-b border-gray-600 py-1 text-black placeholder-gray-500 focus:outline-none focus:border-black"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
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
