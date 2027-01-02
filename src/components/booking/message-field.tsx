import { Field, Textarea } from "@/components/ui/input";

const MAX_MESSAGE = 1000;

export function MessageField({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (message: string) => void;
}) {
  return (
    <Field
      label="Message to the host (optional)"
      htmlFor={id}
      hint={
        value.length > MAX_MESSAGE - 200
          ? `${value.length} of ${MAX_MESSAGE} characters`
          : undefined
      }
    >
      <Textarea
        id={id}
        value={value}
        maxLength={MAX_MESSAGE}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Say what you're making, how many people are coming and what you need."
        className="min-h-24"
      />
    </Field>
  );
}
