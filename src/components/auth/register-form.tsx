"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, User, Palette, Store } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";
import { signUpAction } from "@/lib/actions/auth";

const roleOptions = [
  { value: "customer", label: "Customer", description: "Shop from local sellers", icon: User },
  { value: "artisan", label: "Artisan", description: "Sell handmade products", icon: Palette },
  { value: "business", label: "Business", description: "List your shop or service", icon: Store },
] as const;

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultRole = (searchParams.get("role") as RegisterInput["role"]) || "customer";

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: defaultRole, agreeTerms: undefined },
  });

  async function onSubmit(values: RegisterInput) {
    const result = await signUpAction(values);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    toast.success("Account created! Check your email to verify.");
    router.push("/verify");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-1.5">
        <Label>I want to join as</Label>
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <div className="grid grid-cols-3 gap-2">
              {roleOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => field.onChange(opt.value)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center transition-colors",
                    field.value === opt.value
                      ? "border-primary bg-primary-50 text-primary-700"
                      : "border-border hover:bg-muted"
                  )}
                >
                  <opt.icon className="h-5 w-5" />
                  <span className="text-xs font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          )}
        />
        {errors.role && <p className="text-xs text-destructive">{errors.role.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="fullName">Full name</Label>
        <Input id="fullName" placeholder="Ananya Sharma" {...register("fullName")} />
        {errors.fullName && <p className="text-xs text-destructive">{errors.fullName.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@email.com" {...register("email")} />
        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="phone">Mobile number</Label>
        <div className="flex">
          <span className="inline-flex items-center rounded-l-lg border border-r-0 border-input bg-muted px-3 text-sm text-muted-foreground">
            +91
          </span>
          <Input id="phone" placeholder="98765 43210" className="rounded-l-none" {...register("phone")} />
        </div>
        {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="••••••••" {...register("password")} />
          {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="confirmPassword">Confirm</Label>
          <Input id="confirmPassword" type="password" placeholder="••••••••" {...register("confirmPassword")} />
          {errors.confirmPassword && (
            <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
          )}
        </div>
      </div>

      <Controller
        control={control}
        name="agreeTerms"
        render={({ field }) => (
          <div className="flex items-start gap-2">
            <Checkbox
              id="agreeTerms"
              checked={field.value === true}
              onCheckedChange={(checked) => field.onChange(checked === true)}
            />
            <Label htmlFor="agreeTerms" className="text-xs font-normal text-muted-foreground leading-snug">
              I agree to the Terms of Service and Privacy Policy
            </Label>
          </div>
        )}
      />
      {errors.agreeTerms && <p className="text-xs text-destructive -mt-3">{errors.agreeTerms.message}</p>}

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        Create account
      </Button>
    </form>
  );
}
