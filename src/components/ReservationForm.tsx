import type { FormEvent } from "react";
import { waLink } from "../config";
import { IconWhatsApp } from "./icons";

export const EVENT_TYPES = [
  "Confraternizações empresariais",
  "Celebrações de metas e resultados",
  "Encontros de equipes",
  "Eventos especiais",
  "Solicitações para grupos",
];

interface Field {
  name: string;
  label: string;
  type?: "email" | "tel" | "date" | "time" | "number" | "textarea" | "select";
  required?: boolean;
  autocomplete?: string;
  placeholder?: string;
  full?: boolean;
}

const phone: Field = { name: "wa", label: "WhatsApp", type: "tel", required: true, autocomplete: "tel", placeholder: "(51) 99999-9999" };
const date: Field = { name: "data", label: "Data desejada", type: "date" };
const birthdayFields: Field[] = [
  { name: "nome", label: "Nome completo", required: true, autocomplete: "name", full: true },
  phone,
  date,
  { name: "qtd", label: "Convidados (aprox.)", type: "number", placeholder: "Ex.: 15" },
  { name: "hora", label: "Horário desejado", type: "time" },
  { name: "obs", label: "Observações adicionais", type: "textarea", full: true },
];
const corporateFields: Field[] = [
  { name: "empresa", label: "Nome da empresa", required: true, autocomplete: "organization" },
  { name: "resp", label: "Nome do responsável", required: true, autocomplete: "name" },
  phone,
  { name: "email", label: "E-mail", type: "email", autocomplete: "email" },
  date,
  { name: "qtd", label: "Número de participantes", type: "number", placeholder: "Ex.: 30" },
  { name: "tipo", label: "Tipo de evento", type: "select", full: true },
  { name: "msg", label: "Mensagem adicional", type: "textarea", full: true },
];

function FormControl({ field, id }: { field: Field; id: string }) {
  const common = { id, name: field.name, required: field.required, className: "field" };
  if (field.type === "textarea") return <textarea {...common} rows={3} maxLength={800} />;
  if (field.type === "select") {
    return (
      <select {...common}>
        <option value="">Selecione</option>
        {EVENT_TYPES.map((type) => <option key={type}>{type}</option>)}
        <option>Outro</option>
      </select>
    );
  }
  return (
    <input
      {...common}
      type={field.type ?? "text"}
      placeholder={field.placeholder}
      autoComplete={field.autocomplete}
      min={field.type === "number" ? 1 : undefined}
      pattern={field.type === "tel" ? "(?:[^0-9]*[0-9]){10,15}[^0-9]*" : undefined}
      title={field.type === "tel" ? "Informe seu número com DDD" : undefined}
    />
  );
}

export default function ReservationForm({ corporate = false }: { corporate?: boolean }) {
  const fields = corporate ? corporateFields : birthdayFields;
  const prefix = corporate ? "c" : "b";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const intro = corporate
      ? "Olá, Cúpula! Gostaria de solicitar um orçamento para um evento corporativo."
      : "Olá, Cúpula! Quero comemorar meu aniversário na Cúpula e gostaria de solicitar uma reserva.";
    const details = fields.map(({ name, type, label }) => {
      const value = String(data.get(name) ?? "").trim();
      if (!value) return null;
      const answer = type === "date" ? value.split("-").reverse().join("/") : value;
      return `${label}: ${answer}`;
    });
    const message = `${intro}\n\n${details.filter(Boolean).join("\n")}`;
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} aria-labelledby={`${prefix}-title`} className="reservation-form">
      <h3 className="display" id={`${prefix}-title`}>{corporate ? "Solicite um orçamento" : "Solicite sua reserva"}</h3>
      <div className="form-fields">
        {fields.map((field) => {
          const id = `${prefix}-${field.name}`;
          return (
            <div key={field.name} className={field.full ? "col-span-full" : ""}>
              <label htmlFor={id}>{field.label}{field.required && " *"}</label>
              <FormControl field={field} id={id} />
            </div>
          );
        })}
      </div>
      <button type="submit" className={`btn w-full ${corporate ? "btn-cream" : "btn-primary"}`}>
        <IconWhatsApp aria-hidden="true" />
        {corporate ? "Solicitar orçamento" : "Quero comemorar meu aniversário"}
      </button>
      <p className="mt-3 text-center text-[.82rem]">A mensagem abre no WhatsApp para você revisar e enviar.</p>
    </form>
  );
}