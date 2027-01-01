"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { api, ApiError, errorMessage } from "@/lib/api";
import { formatMoney, pluralize } from "@/lib/format";
import { smallPhoto } from "@/lib/images";
import { useLists } from "@/lib/lists";
import { refreshStudios } from "@/lib/refresh";
import {
  checkForm,
  newStudioForm,
  toRequest,
  type FormErrors,
  type StudioForm,
} from "@/lib/studio-form";
import {
  AvailabilityFields,
  BasicsFields,
  PhotosFields,
  PricingFields,
  windowLabel,
  type FieldsProps,
} from "@/components/host/studio-fields";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Step {
  title: string;
  blurb: string;
  Fields: React.ComponentType<FieldsProps>;
  fields: (keyof StudioForm)[];
}

const STEPS: Step[] = [
  {
    title: "The basics",
    blurb: "Name, space and the first impression.",
    Fields: BasicsFields,
    fields: ["name", "category", "capacity", "area", "city", "address", "sizeSqft", "tagline", "description"],
  },
  {
    title: "Pricing",
    blurb: "Hourly rate, deposit and booking rules.",
    Fields: PricingFields,
    fields: ["hourlyRate", "securityDeposit", "minHours", "maxHours", "cancellationPolicy"],
  },
  {
    title: "Photos & gear",
    blurb: "Show the space and what's in it.",
    Fields: PhotosFields,
    fields: ["images", "equipment", "amenities"],
  },
  {
    title: "Availability",
    blurb: "When creators can book.",
    Fields: AvailabilityFields,
    fields: ["weeklyHours", "unavailableDates", "advanceWindowDays"],
  },
  {
    title: "Review & publish",
    blurb: "Last look before it goes live.",
    Fields: ReviewStep,
    fields: [],
  },
];
const LAST = STEPS.length - 1;

/** The first step with a mistake in it, or -1. */
const stepOf = (errors: FormErrors) =>
  STEPS.findIndex((step) => step.fields.some((field) => errors[field]));

export function AddStudioWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(newStudioForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState<"draft" | "active" | null>(null);

  const patch = (changes: Partial<StudioForm>) => {
    setForm((f) => ({ ...f, ...changes }));
    setFormError("");
    setErrors((e) => {
      const left = { ...e };
      for (const field of Object.keys(changes)) delete left[field as keyof StudioForm];
      return left;
    });
  };

  const goTo = (next: number) => {
    setStep(next);
    document.getElementById("add-studio-steps")?.scrollIntoView({ block: "center" });
  };

  const showErrors = (found: FormErrors, message: string) => {
    setErrors(found);
    setFormError(message);
    const first = stepOf(found);
    if (first !== -1) goTo(first);
  };

  const goNext = () => {
    const found = checkForm(form, "active");
    const here = STEPS[step].fields.filter((field) => found[field]);
    setErrors(Object.fromEntries(here.map((field) => [field, found[field]])));
    if (here.length === 0) goTo(step + 1);
  };

  const save = async (status: "draft" | "active") => {
    const found = checkForm(form, status);
    if (stepOf(found) !== -1) {
      showErrors(
        found,
        status === "draft"
          ? "A draft needs a name, category, city and numbers. Fix the marked fields to save it."
          : "Almost there. Fix the marked fields to publish your studio.",
      );
      return;
    }
    setSaving(status);
    try {
      await api("/studios", { method: "POST", body: { ...toRequest(form), status } });
      refreshStudios();
      toast.success(status === "active" ? "Studio added." : "Draft saved.", {
        description:
          status === "active"
            ? "Creators can find it and send booking requests now."
            : "Only you can see it. Finish and publish it whenever you're ready.",
      });
      router.push("/my-listings");
      // The page stays in memory, so the next studio should start empty.
      setForm(newStudioForm());
      setErrors({});
      setStep(0);
    } catch (error) {
      showErrors(error instanceof ApiError ? error.fields : {}, errorMessage(error));
    }
    setSaving(null);
  };

  const { Fields } = STEPS[step];

  return (
    <div className="flex flex-col gap-10">
      <ol
        id="add-studio-steps"
        className="flex flex-col gap-3 sm:grid sm:grid-cols-5 sm:gap-4"
        aria-label="Add studio steps"
      >
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative">
            <button
              type="button"
              onClick={() => goTo(i)}
              className="flex min-h-11 items-center gap-2.5 rounded-sm pr-3 text-left sm:min-h-0 sm:flex-col sm:items-start sm:pr-4"
              aria-current={i === step ? "step" : undefined}
            >
              <span
                className={cn(
                  "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border bg-page text-sm font-semibold",
                  i < step && "border-ink bg-strong text-on-strong",
                  i === step && "border-2 border-ink text-ink",
                  i > step && "border-field text-muted",
                )}
                aria-hidden
              >
                {i < step ? <Check className="size-3.5" /> : i + 1}
              </span>
              <span className="flex flex-col leading-tight">
                <span
                  className={cn(
                    "text-[15px] font-semibold",
                    i === step ? "text-ink" : "text-muted",
                  )}
                >
                  {s.title}
                </span>
                <span className="mt-1 hidden text-sm leading-snug text-muted lg:block">{s.blurb}</span>
              </span>
            </button>
            {i < LAST ? (
              <span
                className="absolute -right-4 left-8 top-4 hidden h-px bg-field sm:block"
                aria-hidden
              />
            ) : null}
          </li>
        ))}
      </ol>

      {formError ? (
        <p className="rounded-sm bg-error-soft px-4 py-3 text-sm text-error" role="alert">
          {formError}
        </p>
      ) : null}

      <Fields form={form} patch={patch} errors={errors} />

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={() => goTo(step - 1)} disabled={step === 0 || saving !== null}>
            <ArrowLeft className="size-4" aria-hidden />
            Back
          </Button>
          {step < LAST ? (
            <Button onClick={goNext} disabled={saving !== null}>
              Continue
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          ) : null}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button variant="secondary" onClick={() => save("draft")} disabled={saving !== null}>
            {saving === "draft" ? "Saving..." : "Save as Draft"}
          </Button>
          {step === LAST ? (
            <Button onClick={() => save("active")} disabled={saving !== null}>
              {saving === "active" ? "Publishing..." : "Publish Studio"}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ReviewStep({ form }: FieldsProps) {
  const { labelOf } = useLists();
  const openDays = Object.values(form.weeklyHours).filter(Boolean).length;
  const rows = [
    ["Category", labelOf(form.category) || "Not chosen"],
    ["Location", [form.area, form.city].filter((part) => part.trim()).join(", ") || "Not set"],
    ["Capacity", form.capacity ? pluralize(Number(form.capacity), "person", "people") : "Not set"],
    ["Size", form.sizeSqft ? `${Number(form.sizeSqft).toLocaleString("en-US")} sq. ft.` : "Not set"],
    ["Hourly rate", form.hourlyRate ? formatMoney(Number(form.hourlyRate)) : "Not set"],
    ["Security deposit", formatMoney(Number(form.securityDeposit))],
    ["Booking length", `${form.minHours} to ${form.maxHours} hours`],
    ["Open", `${openDays} of 7 days, ${windowLabel(form.advanceWindowDays)}`],
    ["Photos", String(form.images.length)],
    ["Equipment and amenities", String(form.equipment.length + form.amenities.length)],
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[380px_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-line bg-quiet">
          {form.images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={smallPhoto(form.images[0], 800)}
              alt="Cover"
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center text-sm text-muted">
              No cover photo yet
            </span>
          )}
        </div>
        <p className="break-words font-display text-2xl font-bold tracking-[-0.03em] text-ink">
          {form.name.trim() || "No name yet"}
        </p>
        <p className="break-words text-sm leading-relaxed text-body">
          {form.tagline.trim() || "No tagline yet."}
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <dl className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 bg-surface px-5 py-3.5"
            >
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="min-w-0 break-words text-right text-sm font-semibold text-ink">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-body">
          Publishing shows the studio to everyone and opens it for booking requests. You can
          change or pause it at any time.
        </p>
      </div>
    </div>
  );
}
