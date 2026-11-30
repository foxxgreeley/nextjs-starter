"use client";

import { useForm } from "@tanstack/react-form";
import { type SubmitEvent, useState } from "react";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  title: z.string().min(4, "Title is required"),
});

type FormSchemaValues = z.infer<typeof formSchema>;

export default function FormExample() {
  const [submittedValues, setSubmittedValues] =
    useState<FormSchemaValues | null>(null);
  const form = useForm({
    defaultValues: {
      title: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      setSubmittedValues(value);
      console.log("Form submitted with values:", value);
    },
  });

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedValues(null);
    await form.handleSubmit();
  };

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <FieldGroup>
        <form.Field
          name="title"
          // biome-ignore lint/correctness/noChildrenProp: <!-- This is a valid use case for the children prop -->
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <div className="flex justify-between items-center">
                  <FieldLabel htmlFor={field.name}>Bug Title</FieldLabel>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </div>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="Enter a title for your bug report"
                  autoComplete="off"
                />
                <FieldDescription>
                  Provide a concise title for your bug report.
                </FieldDescription>
              </Field>
            );
          }}
        />
      </FieldGroup>
      <Button type="submit"> Submit</Button>
      {submittedValues && (
        <div className="mt-2 text-green-600">
          Form submitted successfully with values:{" "}
          {JSON.stringify(submittedValues)}
        </div>
      )}
    </form>
  );
}
