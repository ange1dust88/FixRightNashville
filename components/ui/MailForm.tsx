"use client";
import { toast } from "sonner";
import { useState } from "react";
function MailForm() {
  const [form, setForm] = useState({
  name: "",
  email: "",
  phone: "",
  message: "",
});

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      toast("Request sent!");
      setForm({ name: "", email: "", phone: "", message: "" });
    } else {
      toast("Something went wrong");
    }
  };

  return (
    <form className="space-y-10" onSubmit={handleSubmit}>
      <div>
        <input
          required
          type="text"
          placeholder="Name"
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
          className="w-full bg-transparent border-b border-gray-600 py-1 text-black placeholder-gray-500 focus:outline-none focus:border-black"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
      </div>

      <div>
        <textarea
          required
          placeholder="Message"
          className="w-full bg-transparent border-b border-gray-600 py-1 text-black placeholder-gray-500 focus:outline-none focus:border-black"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      <button
        type="submit"
        className="w-full border border-black text-black py-3 text-lg font-medium hover:bg-black hover:text-white transition uppercase duration-400 cursor-pointer"
      >
        Get a Free Quote
      </button>

      <p className="text-sm text-gray-600 text-center -mt-6">
        By clicking the button, you agree to the processing of personal data.
      </p>
    </form>
  );
}

export default MailForm;
