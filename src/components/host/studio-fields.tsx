"use client";

import { useLists } from "@/lib/lists";
import type { CancellationPolicy } from "@/lib/types";
import type { FormErrors, StudioForm } from "@/lib/studio-form";
import { pluralize } from "@/lib/format";
import { useSession } from "@/lib/auth/session";
import { ChipPicker } from "@/components/host/chip-picker";
import { PhotoPicker } from "@/components/host/photo-picker";
import { UnavailableDatesEditor } from "@/components/host/unavailable-dates-editor";
import { WeeklyHoursEditor } from "@/components/host/weekly-hours-editor";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";

/** The form's parts. Add Studio shows one at a time, Update Studio shows them all. */
export interface FieldsProps {
  form: StudioForm;
  patch: (changes: Partial<StudioForm>) => void;
  errors: FormErrors;
}

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);

const POLICIES: Record<CancellationPolicy, string> = {
  flexible: "Flexible: free up to 24 hours before",
  moderate: "Moderate: free up to 3 days before",
  strict: "Strict: the host decides case by case",
};

const WINDOWS: Record<string, string> = {
  "14": "2 weeks ahead",
  "30": "1 month ahead",
  "60": "2 months ahead",
  "90": "3 months ahead",
};
export const windowLabel = (days: string) => WINDOWS[days] ?? `${days} days ahead`;

export function BasicsFields({ form, patch, errors }: FieldsProps) {
  const { user } = useSession();
  const { categories, error, labelOf } = useLists();

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field label="Studio name" htmlFor="studio-name" required error={errors.name} className="sm:col-span-2">
        <Input
          id="studio-name"
          value={form.name}
          maxLength={100}
          onChange={(e) => patch({ name: e.target.value })}
          placeholder="North Light Loft"
          aria-invalid={Boolean(errors.name)}
        />
      </Field>

      <Field
        label="Studio category"
        htmlFor="studio-category"
        required
        error={
          error ? "The categories didn't load. We keep trying, one moment." : errors.category
        }
      >
        <Select
          value={form.category}
          disabled={!categories}
          onValueChange={(category) => patch({ category })}
        >
          <SelectTrigger
            id="studio-category"
            aria-label="Studio category"
            aria-invalid={Boolean(errors.category)}
          >
            {labelOf(form.category) || (
              <span className="text-muted">
                {categories ? "Choose a category" : "Loading..."}
              </span>
            )}
          </SelectTrigger>
          <SelectContent>
            {categories?.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field
        label="Most people at once"
        htmlFor="studio-capacity"
        required
        error={errors.capacity}
      >
        <NumberInput
          id="studio-capacity"
          value={form.capacity}
          onChange={(capacity) => patch({ capacity })}
          placeholder="5"
          unit="people"
          invalid={Boolean(errors.capacity)}
        />
      </Field>

      <Field label="Area" htmlFor="studio-area" required error={errors.area}>
        <Input
          id="studio-area"
          value={form.area}
          maxLength={60}
          onChange={(e) => patch({ area: e.target.value })}
          placeholder="Banani"
          aria-invalid={Boolean(errors.area)}
        />
      </Field>

      <Field label="City" htmlFor="studio-city" required error={errors.city}>
        <Input
          id="studio-city"
          value={form.city}
          maxLength={60}
          onChange={(e) => patch({ city: e.target.value })}
          placeholder="Dhaka"
          aria-invalid={Boolean(errors.city)}
        />
      </Field>

      <Field
        label="Full address"
        htmlFor="studio-address"
        error={errors.address}
        hint="Private. A creator only sees it after you confirm their booking."
      >
        <Input
          id="studio-address"
          value={form.address}
          maxLength={200}
          onChange={(e) => patch({ address: e.target.value })}
          placeholder="Road, area, city and postcode"
          aria-invalid={Boolean(errors.address)}
        />
      </Field>

      <Field
        label="Size"
        htmlFor="studio-size"
        required
        error={errors.sizeSqft}
        hint="Roughly, for the working area."
      >
        <NumberInput
          id="studio-size"
          value={form.sizeSqft}
          onChange={(sizeSqft) => patch({ sizeSqft })}
          placeholder="500"
          unit="sq. ft."
          invalid={Boolean(errors.sizeSqft)}
        />
      </Field>

      <Field
        label="One-line tagline"
        htmlFor="studio-tagline"
        required
        error={errors.tagline}
        className="sm:col-span-2"
      >
        <Input
          id="studio-tagline"
          value={form.tagline}
          maxLength={160}
          onChange={(e) => patch({ tagline: e.target.value })}
          placeholder="A bright corner studio for portraits and content days."
          aria-invalid={Boolean(errors.tagline)}
        />
      </Field>

      <Field
        label="Describe your space"
        htmlFor="studio-description"
        required
        error={errors.description}
        className="sm:col-span-2"
        hint="Start a new paragraph with an empty line."
      >
        <Textarea
          id="studio-description"
          value={form.description}
          maxLength={5000}
          onChange={(e) => patch({ description: e.target.value })}
          placeholder="Start with the room: its size, light and mood. Then the equipment, and practical things like access and parking."
          className="min-h-40"
          aria-invalid={Boolean(errors.description)}
        />
      </Field>

      <Field label="Host name" htmlFor="host-name" hint="From your account.">
        <Input id="host-name" value={user?.name ?? ""} readOnly disabled />
      </Field>
      <Field label="Host email" htmlFor="host-email" hint="From your account. Never shown in public.">
        <Input id="host-email" value={user?.email ?? ""} readOnly disabled />
      </Field>
    </div>
  );
}

export function PricingFields({ form, patch, errors }: FieldsProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Field label="Hourly rate" htmlFor="studio-rate" required error={errors.hourlyRate}>
        <NumberInput
          id="studio-rate"
          value={form.hourlyRate}
          onChange={(hourlyRate) => patch({ hourlyRate })}
          prefix="$"
          unit="/ hr"
          placeholder="40"
          invalid={Boolean(errors.hourlyRate)}
        />
      </Field>

      <Field
        label="Security deposit"
        htmlFor="studio-deposit"
        error={errors.securityDeposit}
        hint="Shown next to the price, never added to it. Use 0 for none."
      >
        <NumberInput
          id="studio-deposit"
          value={form.securityDeposit}
          onChange={(securityDeposit) => patch({ securityDeposit })}
          prefix="$"
          invalid={Boolean(errors.securityDeposit)}
        />
      </Field>

      <HoursField
        id="studio-min-hours"
        label="Shortest booking"
        value={form.minHours}
        onChange={(minHours) => patch({ minHours })}
        error={errors.minHours}
      />
      <HoursField
        id="studio-max-hours"
        label="Longest booking"
        value={form.maxHours}
        onChange={(maxHours) => patch({ maxHours })}
        error={errors.maxHours}
      />

      <Field
        label="Cancellation policy"
        htmlFor="studio-policy"
        className="sm:col-span-2"
        hint="Creators see this before they send a request."
      >
        <Select
          value={form.cancellationPolicy}
          onValueChange={(v) => patch({ cancellationPolicy: v as CancellationPolicy })}
        >
          <SelectTrigger id="studio-policy" aria-label="Cancellation policy">
            {POLICIES[form.cancellationPolicy]}
          </SelectTrigger>
          <SelectContent>
            {Object.entries(POLICIES).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <p className="text-sm leading-relaxed text-muted sm:col-span-2">
        Creators pay you directly. StudioSpace never handles the money.
      </p>
    </div>
  );
}

export function PhotosFields({ form, patch, errors }: FieldsProps) {
  const { categories, amenities } = useLists();

  return (
    <div className="flex flex-col gap-10">
      <PhotoPicker
        value={form.images}
        onChange={(images) => patch({ images })}
        error={errors.images}
      />
      <div className="grid gap-10 lg:grid-cols-2">
        <ChipPicker
          label="Equipment"
          hint={
            errors.equipment ??
            (form.category
              ? "What's in the room that creators can use."
              : "Choose a category first to see suggestions, or add your own.")
          }
          options={categories?.find((c) => c.id === form.category)?.equipment ?? []}
          value={form.equipment}
          onChange={(equipment) => patch({ equipment })}
          inputId="studio-equipment"
        />
        <ChipPicker
          label="Amenities"
          hint={errors.amenities ?? "The extras that make a long day easier."}
          options={amenities ?? []}
          value={form.amenities}
          onChange={(amenities) => patch({ amenities })}
          inputId="studio-amenities"
        />
      </div>
    </div>
  );
}

export function AvailabilityFields({ form, patch, errors }: FieldsProps) {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-[13px] font-medium text-body">Weekly opening hours</p>
          <p className="text-[13px] text-muted">
            When the space can be booked, week after week. Times are Dhaka time.
          </p>
          {errors.weeklyHours ? (
            <p className="text-[13px] text-error" role="alert">
              {errors.weeklyHours}
            </p>
          ) : null}
        </div>
        <WeeklyHoursEditor
          value={form.weeklyHours}
          onChange={(weeklyHours) => patch({ weeklyHours })}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-[13px] font-medium text-body">Dates to block</p>
          <p className="text-[13px] text-muted">
            Maintenance, private shoots and holidays.
          </p>
          {errors.unavailableDates ? (
            <p className="text-[13px] text-error" role="alert">
              {errors.unavailableDates}
            </p>
          ) : null}
        </div>
        <UnavailableDatesEditor
          value={form.unavailableDates}
          onChange={(unavailableDates) => patch({ unavailableDates })}
        />
      </div>

      <Field
        label="How far ahead creators can book"
        htmlFor="studio-window"
        error={errors.advanceWindowDays}
        className="max-w-xs"
      >
        <Select
          value={form.advanceWindowDays}
          onValueChange={(advanceWindowDays) => patch({ advanceWindowDays })}
        >
          <SelectTrigger id="studio-window" aria-label="How far ahead creators can book">
            {windowLabel(form.advanceWindowDays)}
          </SelectTrigger>
          <SelectContent>
            {Object.entries(WINDOWS).map(([days, label]) => (
              <SelectItem key={days} value={days}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}

function HoursField({
  id,
  label,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <Field label={label} htmlFor={id} required error={error}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} aria-label={label}>
          {pluralize(Number(value), "hour")}
        </SelectTrigger>
        <SelectContent>
          {HOURS.map((h) => (
            <SelectItem key={h} value={String(h)}>
              {pluralize(h, "hour")}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

/** Digits only. Number inputs in browsers also accept things like "1e5". */
function NumberInput({
  id,
  value,
  onChange,
  prefix,
  unit,
  placeholder,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  unit?: string;
  placeholder?: string;
  invalid: boolean;
}) {
  return (
    <div className="relative">
      {prefix ? (
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted">
          {prefix}
        </span>
      ) : null}
      <Input
        id={id}
        inputMode="numeric"
        maxLength={7}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
        className={prefix ? "pl-9 pr-16" : "pr-16"}
        aria-invalid={invalid}
      />
      {unit ? (
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted">
          {unit}
        </span>
      ) : null}
    </div>
  );
}
