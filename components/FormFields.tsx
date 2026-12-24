import { Controller, FieldValues, Control, Path } from "react-hook-form";
import type { LucideIcon } from "lucide-react";
import {
  FormControl,
  FormItem,
  FormLabel,
  FormDescription,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { cn } from "@/lib/utils";

interface FormFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  placeholder?: string;
  type?: string;
  description?: string;
  autocomplete?: string;
  icon?: LucideIcon;
  inputClassName?: string;
}

const FormFields = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = "text",
  description,
  autocomplete = "on",
  icon: Icon,
  inputClassName,
}: FormFieldProps<T>) => {
  return (
    <FormItem className="space-y-2">
      <FormLabel className="text-sm font-semibold text-foreground">
        {label}
      </FormLabel>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <>
            <div className="relative">
              <FormControl>
                {type === "textarea" ? (
                  <Textarea
                    {...field}
                    placeholder={placeholder}
                    aria-invalid={!!fieldState.error}
                    onChange={(e) => field.onChange(e.target.value)}
                    rows={4}
                    className={cn(
                      "min-h-[112px] resize-none rounded-xl border-border bg-background px-3.5 py-3 text-sm font-medium text-foreground shadow-sm transition-all placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/10",
                      inputClassName
                    )}
                  />
                ) : (
                  <Input
                    {...field}
                    className={cn(
                      "h-12 rounded-xl border-border bg-background px-3.5 text-sm font-medium text-foreground shadow-sm transition-all placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/10",
                      Icon && "pl-10",
                      fieldState.error &&
                        "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/10",
                      inputClassName
                    )}
                    placeholder={placeholder}
                    type={type}
                    aria-invalid={!!fieldState.error}
                    onChange={(e) =>
                      type === "number"
                        ? field.onChange(parseInt(e.target.value))
                        : field.onChange(e.target.value)
                    }
                    autoComplete={autocomplete}
                  />
                )}
              </FormControl>
              {Icon && type !== "textarea" && (
                <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              )}
            </div>
            {description && (
              <FormDescription className="text-xs text-muted-foreground">
                {description}
              </FormDescription>
            )}
            {fieldState.error && (
              <FormMessage className="text-xs font-semibold">
                {fieldState.error.message}
              </FormMessage>
            )}
          </>
        )}
      />
    </FormItem>
  );
};

export default FormFields;
