"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { planNames, spaceOptions } from "@/lib/data";
import { usePlan } from "./PlanContext";
import { useReveal } from "./Reveal";

type Values = { name: string; email: string; space: string; message: string };
type Field = keyof Values;

const initialValues: Values = { name: "", email: "", space: "", message: "" };

/* Her kural geçerliyse true, değilse hata mesajı döner */
const rules: Record<Field, (v: string) => true | string> = {
  name: (v) => v.trim().length >= 3 || "Lütfen adınızı ve soyadınızı girin.",
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Geçerli bir e-posta adresi girin.",
  space: (v) => v !== "" || "Lütfen mekân türünü seçin.",
  message: (v) => v.trim().length >= 10 || "Lütfen en az 10 karakterlik bir açıklama yazın.",
};

const fieldOrder = Object.keys(rules) as Field[];

export default function QuoteForm() {
  const { plan, setPlan } = usePlan();
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [success, setSuccess] = useState(false);
  const { ref, visible } = useReveal<HTMLFormElement>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const validate = (field: Field, value: string) => {
    const result = rules[field](value);
    return result === true ? undefined : result;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const field = e.target.name as Field;
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    // Hatalı alan düzeltildikçe hatayı anında güncelle
    if (errors[field]) setErrors((err) => ({ ...err, [field]: validate(field, value) }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Partial<Record<Field, string>> = {};
    fieldOrder.forEach((f) => {
      const msg = validate(f, values[f]);
      if (msg) nextErrors[f] = msg;
    });
    setErrors(nextErrors);

    const firstInvalid = fieldOrder.find((f) => nextErrors[f]);
    if (firstInvalid) {
      (e.currentTarget.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    // Gerçek projede burada bir Route Handler'a (app/api/...) veya Server Action'a gönderim yapılır
    setValues(initialValues);
    setPlan("");
    setSuccess(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSuccess(false), 5000);
  };

  const fieldClass = (f: Field) => `field${errors[f] ? " invalid" : ""}`;

  return (
    <form ref={ref} className={`form reveal${visible ? " visible" : ""}`} onSubmit={handleSubmit} noValidate>
      <div className="form__row">
        <div className={fieldClass("name")}>
          <label htmlFor="name">Ad Soyad</label>
          <input type="text" id="name" name="name" placeholder="Adınız Soyadınız" required value={values.name} onChange={handleChange} />
          <small className="field__error">{errors.name}</small>
        </div>
        <div className={fieldClass("email")}>
          <label htmlFor="email">E-posta</label>
          <input type="email" id="email" name="email" placeholder="ornek@mail.com" required value={values.email} onChange={handleChange} />
          <small className="field__error">{errors.email}</small>
        </div>
      </div>
      <div className="form__row">
        <div className={fieldClass("space")}>
          <label htmlFor="space">Mekân türü</label>
          <select id="space" name="space" required value={values.space} onChange={handleChange}>
            <option value="">Seçiniz</option>
            {spaceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <small className="field__error">{errors.space}</small>
        </div>
        <div className="field">
          <label htmlFor="plan">Paket</label>
          <select id="plan" name="plan" value={plan} onChange={(e) => setPlan(e.target.value as typeof plan)}>
            <option value="">Henüz karar vermedim</option>
            {planNames.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>
      <div className={fieldClass("message")}>
        <label htmlFor="message">Rafınızı kısaca anlatın</label>
        <textarea id="message" name="message" rows={4} placeholder="Ölçüler, tarzınız, sevdiğiniz kitap türleri..." required value={values.message} onChange={handleChange} />
        <small className="field__error">{errors.message}</small>
      </div>
      <button type="submit" className="btn btn--primary btn--block">Teklif İste</button>
      {success && (
        <p className="form__success" role="status">
          Teşekkürler! Talebiniz alındı, en kısa sürede dönüş yapacağız.
        </p>
      )}
    </form>
  );
}
