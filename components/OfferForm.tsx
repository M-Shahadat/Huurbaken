"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Dict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { EMAIL_RE, POSTCODE_RE, formatPostcode, isTestMode, phoneDigits, submitLead } from "@/lib/lead";

type Values = {
  postcode: string;
  houseNumber: string;
  addition: string;
  propertyType: string;
  name: string;
  phone: string;
  email: string;
  message: string;
};
type Field = keyof Values;
type Status = "idle" | "sending" | "success" | "error";

const EMPTY: Values = { postcode: "", houseNumber: "", addition: "", propertyType: "", name: "", phone: "", email: "", message: "" };
const ADDRESS: Field[] = ["postcode", "houseNumber"];
const CONTACT: Field[] = ["name", "phone", "email"];

function validate(f: Field, v: Values, e: Dict["form"]["errors"]): string | undefined {
  const val = v[f].trim();
  switch (f) {
    case "postcode":
      if (!val) return e.required;
      if (!POSTCODE_RE.test(val)) return e.postcode;
      return;
    case "houseNumber":
      if (!val) return e.required;
      if (!/^\d{1,5}$/.test(val)) return e.houseNumber;
      return;
    case "name":
      if (!val) return e.required;
      return;
    case "phone":
      if (!val) return e.required;
      if (phoneDigits(val) < 10) return e.phone;
      return;
    case "email":
      if (!val) return e.required;
      if (!EMAIL_RE.test(val)) return e.email;
      return;
  }
}

export function OfferForm({
  t,
  locale,
  variant,
  idPrefix,
}: {
  t: Dict;
  locale: Locale;
  variant: "compact" | "full";
  idPrefix: string;
}) {
  const f = t.form;
  const uid = useId();
  const id = (name: string) => `${idPrefix}-${name}`;
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<Status>("idle");
  const [showSummary, setShowSummary] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const movedStep = useRef(false);
  const movedBack = useRef(false);

  const twoStep = variant === "compact";
  const required: Field[] = twoStep ? (step === 1 ? ADDRESS : CONTACT) : [...ADDRESS, ...CONTACT];

  useEffect(() => {
    if (movedStep.current) {
      formRef.current?.querySelector<HTMLInputElement>(`#${CSS.escape(id(step === 1 ? "postcode" : "name"))}`)?.focus();
      movedStep.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function set(field: Field, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) {
      const next = { ...values, [field]: value };
      setErrors((e) => ({ ...e, [field]: validate(field, next, f.errors) }));
    }
  }

  function blur(field: Field) {
    let v = values;
    if (field === "postcode") {
      v = { ...values, postcode: formatPostcode(values.postcode) };
      setValues(v);
    }
    if (v[field].trim() || errors[field]) setErrors((e) => ({ ...e, [field]: validate(field, v, f.errors) }));
  }

  function check(fields: Field[]) {
    const next: Partial<Record<Field, string>> = {};
    for (const k of fields) next[k] = validate(k, values, f.errors);
    setErrors((e) => ({ ...e, ...next }));
    const firstBad = fields.find((k) => next[k]);
    if (firstBad) {
      setShowSummary(true);
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(firstBad))}`)?.focus();
      return false;
    }
    setShowSummary(false);
    return true;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    if (!check(required)) return;
    if (twoStep && step === 1) {
      movedStep.current = true;
      setStep(2);
      return;
    }
    setStatus("sending");
    try {
      await submitLead({ ...values, postcode: formatPostcode(values.postcode), locale, page: variant });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setValues(EMPTY);
    setErrors({});
    setStep(1);
    setStatus("idle");
    setShowSummary(false);
  }

  const card = "rounded-[1.25rem] border border-kade bg-getij p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] sm:p-8";

  if (status === "success") {
    const first = values.name.trim().split(/\s+/)[0] || "";
    return (
      <div ref={successRef} tabIndex={-1} role="status" className={`${card} enter outline-none`}>
        <div className="grid size-12 place-items-center rounded-full bg-groen text-nacht">
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <path d="M5 11.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="t-display t-m mt-6">{f.success.title.replace("{name}", first)}</h2>
        <p className="mt-3 text-mist">{f.success.body}</p>
        <ol className="mt-6 grid gap-3">
          {f.success.steps.map((s, i) => (
            <li key={s} className="flex gap-4">
              <span className="t-label grid size-7 shrink-0 place-items-center rounded-full bg-kade text-kalk">{i + 1}</span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
        <button type="button" onClick={reset} className="btn btn-ghost mt-8 w-full sm:w-auto">
          {f.success.again}
        </button>
      </div>
    );
  }

  const input = (name: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, opt = false) => {
    const err = errors[name];
    const hint = name === "postcode" ? f.postcodeHint : undefined;
    const describedBy = [err ? id(`${name}-err`) : "", hint ? id(`${name}-hint`) : ""].filter(Boolean).join(" ") || undefined;
    return (
      <div className="grid content-start gap-2">
        <label htmlFor={id(name)} className="text-sm font-semibold">
          {label}
          {opt && <span className="font-normal text-mist"> ({f.optional})</span>}
        </label>
        <input
          id={id(name)}
          name={name}
          className="field"
          value={values[name]}
          onChange={(e) => set(name, e.target.value)}
          onBlur={() => blur(name)}
          aria-invalid={err ? true : undefined}
          aria-describedby={describedBy}
          aria-required={!opt || undefined}
          {...props}
        />
        {err ? (
          <p id={id(`${name}-err`)} className="flex items-start gap-1.5 text-sm text-rood">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 shrink-0">
              <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 4.5v4.2M8 10.8v.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {err}
          </p>
        ) : hint ? (
          <p id={id(`${name}-hint`)} className="text-sm text-mist">
            {hint}
          </p>
        ) : null}
      </div>
    );
  };

  const addressFields = (
    <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-4">
      {input("postcode", f.postcode, { autoComplete: "postal-code", placeholder: "1017 CT", maxLength: 7, autoCapitalize: "characters" })}
      {input("houseNumber", f.houseNumber, { inputMode: "numeric", autoComplete: "address-line2", placeholder: "42", maxLength: 5 })}
    </div>
  );

  const contactFields = (
    <div className="grid gap-4">
      {input("name", f.name, { autoComplete: "name" })}
      <div className="grid gap-4 sm:grid-cols-2">
        {input("phone", f.phone, { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "06 12345678" })}
        {input("email", f.email, { type: "email", autoComplete: "email", inputMode: "email" })}
      </div>
    </div>
  );

  const sending = status === "sending";
  const submitLabel = sending ? f.sending : twoStep && step === 1 ? f.next : f.submit;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={card} aria-labelledby={`${uid}-title`} aria-busy={sending}>
      {twoStep && (
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="t-label text-mist">{f.step.replace("{n}", String(step))}</p>
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-8 rounded-full bg-licht" />
            <span className={`h-1.5 w-8 rounded-full transition-colors ${step === 2 ? "bg-licht" : "bg-kade"}`} />
          </div>
        </div>
      )}
      <h2 id={`${uid}-title`} className="t-display t-m mb-6">
        {twoStep && step === 2 ? f.contactTitle : f.addressTitle}
      </h2>

      {twoStep ? (
        step === 1 ? (
          <div key="s1" className={movedBack.current ? "enter" : undefined}>
            {addressFields}
          </div>
        ) : (
          <div key="s2" className="enter grid gap-4">
            <p className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-nacht/60 px-4 py-3 text-sm">
              <span className="font-semibold">
                {formatPostcode(values.postcode)} · {values.houseNumber}
              </span>
              <button
                type="button"
                className="link text-mist hover:text-kalk"
                onClick={() => {
                  movedStep.current = true;
                  movedBack.current = true;
                  setStep(1);
                }}
              >
                {f.back}
              </button>
            </p>
            {contactFields}
          </div>
        )
      ) : (
        <div className="grid gap-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.8fr)]">
            {input("postcode", f.postcode, { autoComplete: "postal-code", placeholder: "1017 CT", maxLength: 7, autoCapitalize: "characters" })}
            {input("houseNumber", f.houseNumber, { inputMode: "numeric", placeholder: "42", maxLength: 5 })}
            {input("addition", f.addition, { placeholder: "A", maxLength: 6 }, true)}
          </div>
          <fieldset>
            <legend className="mb-3 text-sm font-semibold">
              {f.type} <span className="font-normal text-mist">({f.optional})</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {t.propertyTypes.map((pt) => (
                <label key={pt.key} className="relative">
                  <input
                    type="radio"
                    name="propertyType"
                    value={pt.key}
                    checked={values.propertyType === pt.key}
                    onChange={() => set("propertyType", pt.key)}
                    className="peer sr-only"
                  />
                  <span className="chip">{pt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {contactFields}
          <div className="grid gap-2">
            <label htmlFor={id("message")} className="text-sm font-semibold">
              {f.message} <span className="font-normal text-mist">({f.optional})</span>
            </label>
            <textarea
              id={id("message")}
              name="message"
              className="field"
              rows={4}
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
              aria-describedby={id("message-hint")}
            />
            <p id={id("message-hint")} className="text-sm text-mist">
              {f.messageHint}
            </p>
          </div>
        </div>
      )}

      {showSummary && Object.values(errors).some(Boolean) && (
        <p role="alert" className="mt-5 rounded-xl border border-rood/50 bg-rood/10 px-4 py-3 text-sm text-kalk">
          {f.errors.summary}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="mt-5 rounded-xl border border-rood/50 bg-rood/10 px-4 py-3 text-sm text-kalk">
          {f.errors.network}
        </p>
      )}

      <button type="submit" className="btn btn-primary mt-6 w-full" disabled={sending}>
        {sending && (
          <svg className="animate-spin" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth="2.2" />
            <path d="M16 9a7 7 0 0 0-7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        )}
        {submitLabel}
        {!sending && <span aria-hidden="true">→</span>}
      </button>
      <p className="mt-4 text-center text-sm text-mist">{twoStep && step === 1 ? f.note : f.privacy}</p>
      {isTestMode && <p className="mt-2 text-center text-xs text-mist/80">{f.testNote}</p>}
    </form>
  );
}
