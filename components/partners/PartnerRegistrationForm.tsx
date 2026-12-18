
"use client";

import { FormEvent, useState } from "react";
import {
  User,
  Building2,
  MapPin,
  Contact,
  CheckCircle2,
  Loader2,
  Send
} from "lucide-react";

const initialForm = {
  fullName: "",
  mobile: "",
  email: "",
  businessName: "",
  businessType: "",
  address: "",
  city: "",
  district: "",
  state: "",
  pinCode: "",
  website: "",
  contactName: "",
  contactMobile: "",
  consent: false
};

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

export default function PartnerRegistrationForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function updateField(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value, type } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value
    }));
  }


  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  
    setError("");
    setMessage("");
  
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
  
    if (form.contactMobile &&
        !/^[6-9]\d{9}$/.test(form.contactMobile)) {
      setError("Enter a valid alternate mobile number.");
      return;
    }
  
    if (!/^\d{6}$/.test(form.pinCode)) {
      setError("Enter a valid 6-digit PIN code.");
      return;
    }
  
    if (!form.consent) {
      setError("Please accept the consent declaration.");
      return;
    }
  
    setLoading(true);
  
    try {
      console.log(form)
      const response = await fetch("/api/partner-enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
  
      const result = await response.json();
  
      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Registration failed."
        );
      }
  
      setMessage(
        `Registration successful! Reference ID: ${result.id}`
      );
  
      setForm(initialForm);
  
    } catch (error) {
        console.log(error)
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }
  
  return (
    <section
      id="partner-registration"
      className="bg-slate-50 px-4 py-20 md:px-6"
    >
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl">
        <div className="bg-[#1E375A] px-8 py-10 text-white md:px-12">
          <span className="font-semibold uppercase tracking-widest text-orange-400">
            Partner Registration
          </span>

          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            Register Your Centre
          </h2>

          <p className="mt-3 text-blue-200">
            Complete the form below to submit your partner
            / centre enquiry to Qubinaire.
          </p>

          <p className="mt-5 text-xs text-blue-200">
            Fields marked with * are mandatory.
          </p>
        </div>

        <form onSubmit={handleSubmit} method="POST" className="p-6 md:p-12">

          {/* PERSONAL INFORMATION */}
          <div className="mb-10">
            <SectionHeading
              icon={<User size={20} />}
              title="Personal Information"
            />

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Field label="Full Name *">
                <input
                  required
                  name="fullName"
                  value={form.fullName}
                  onChange={updateField}
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </Field>

              <Field label="Mobile Number *">
                <input
                  required
                  name="mobile"
                  type="tel"
                  maxLength={10}
                  value={form.mobile}
                  onChange={updateField}
                  placeholder="10-digit mobile number"
                  className={inputClass}
                />
              </Field>

              <Field label="Email Address">
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="example@email.com"
                  className={inputClass}
                />
              </Field>
            </div>
          </div>

          {/* BUSINESS INFORMATION */}
          <div className="mb-10">
            <SectionHeading
              icon={<Building2 size={20} />}
              title="Centre / Business Information"
            />

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Field label="Centre / Business Name *">
                <input
                  required
                  name="businessName"
                  value={form.businessName}
                  onChange={updateField}
                  placeholder="Enter centre or business name"
                  className={inputClass}
                />
              </Field>

              <Field label="Business Type *">
                <select
                  required
                  name="businessType"
                  value={form.businessType}
                  onChange={updateField}
                  className={inputClass}
                >
                  <option value="">Select business type</option>
                  <option value="Computer Centre">Computer Centre</option>
                  <option value="Coaching Centre">Coaching Centre</option>
                  <option value="Training Institute">Training Institute</option>
                  <option value="Other">Other</option>
                </select>
              </Field>

              <div className="md:col-span-2">
                <Field label="Centre Address *">
                  <textarea
                    required
                    rows={3}
                    name="address"
                    value={form.address}
                    onChange={updateField}
                    placeholder="Complete centre address"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="City *">
                <input
                  required
                  name="city"
                  value={form.city}
                  onChange={updateField}
                  placeholder="Enter city"
                  className={inputClass}
                />
              </Field>

              <Field label="District *">
                <input
                  required
                  name="district"
                  value={form.district}
                  onChange={updateField}
                  placeholder="Enter district"
                  className={inputClass}
                />
              </Field>

              <Field label="State *">
                <input
                  required
                  name="state"
                  value={form.state}
                  onChange={updateField}
                  placeholder="Enter state"
                  className={inputClass}
                />
              </Field>

              <Field label="PIN Code *">
                <input
                  required
                  name="pinCode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={form.pinCode}
                  onChange={updateField}
                  placeholder="6-digit PIN code"
                  className={inputClass}
                />
              </Field>

              <div className="md:col-span-2">
                <Field label="Website / Social Media Link (Optional)">
                  <input
                    name="website"
                    type="url"
                    value={form.website}
                    onChange={updateField}
                    placeholder="https://www.example.com"
                    className={inputClass}
                  />
                </Field>
              </div>
            </div>
          </div>

          {/* CONTACT PERSON */}
          <div className="mb-10">
            <SectionHeading
              icon={<Contact size={20} />}
              title="Contact Person (If Different)"
            />

            <p className="mt-2 text-sm text-slate-500">
              Complete these fields only if another person
              should be contacted for this registration.
            </p>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Field label="Contact Person Name (Optional)">
                <input
                  name="contactName"
                  value={form.contactName}
                  onChange={updateField}
                  placeholder="Enter contact person name"
                  className={inputClass}
                />
              </Field>

              <Field label="Contact Person Mobile (Optional)">
                <input
                  name="contactMobile"
                  type="tel"
                  maxLength={10}
                  value={form.contactMobile}
                  onChange={updateField}
                  placeholder="Alternate mobile number"
                  className={inputClass}
                />
              </Field>
            </div>
          </div>

          {/* CONSENT */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <SectionHeading
              icon={<CheckCircle2 size={20} />}
              title="Consent"
            />

            <label className="mt-5 flex cursor-pointer items-start gap-3">
              <input
                required
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={updateField}
                className="mt-1 h-5 w-5 accent-orange-500"
              />

              <span className="text-sm leading-7 text-slate-700">
                I confirm that the information submitted is
                correct and agree to be contacted by Qubinaire
                regarding registration and program details.
                <strong> *</strong>
              </span>
            </label>
          </div>

          {error && (
            <div role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {message && (
            <div role="status" className="mt-6 rounded-xl bg-green-50 p-4 text-sm text-green-700">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-orange-500 px-6 py-4 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Submitting...
              </>
            ) : (
              <>
                Submit Registration
                <Send size={18} />
              </>
            )}
          </button>

          <p className="mt-5 text-center text-xs text-slate-500">
            By submitting this form, you agree to be contacted
            by Qubinaire regarding partner registration.
          </p>
        </form>
      </div>
    </section>
  );
}

function SectionHeading({
  icon,
  title
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
        {icon}
      </span>
      <h3 className="text-xl font-bold text-[#1E375A]">
        {title}
      </h3>
    </div>
  );
}

function Field({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}
