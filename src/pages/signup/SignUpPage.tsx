import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import signupImage from "@/assets/signup-lounge.jpg";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const signupSchema = z.object({
  email: z.email("Please enter a valid email"),

  username: z.string().min(3, "Username must be at least 3 characters"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain an uppercase letter")
    .regex(/[0-9]/, "Password must contain a number"),

  terms: z.boolean().refine((value) => value === true, {
    message: "You must accept the Terms of Service and Privacy Policy",
  }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
    </svg>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function SignUpPage() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      username: "",
      password: "",
      terms: false,
    },
  });

  const onSubmit = async (values: SignupFormValues) => {
    // TODO: replace with the real auth service call once it exists.
    console.log("signup values", values);
    await new Promise((resolve) => setTimeout(resolve, 800));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6 sm:p-12">
      <main className="grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl bg-card shadow-[0_32px_64px_-16px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04] md:grid-cols-2">
        {/* Brand Panel */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-secondary p-10 md:flex">
          <div className="relative z-10">
            <div className="mb-12 flex items-center gap-2">
              <div className="size-6 rounded-[4px] bg-foreground" />
              <span className="text-sm font-semibold tracking-tight text-secondary-foreground">
                Arcane
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-balance text-3xl font-medium leading-tight text-secondary-foreground">
                Join the conversation.
              </h1>
              <p className="max-w-[35ch] text-pretty leading-relaxed text-muted-foreground">
                A calmer place to talk code, strategy, and everything in
                between. No noise, no clutter.
              </p>
            </div>
          </div>

          <div className="relative z-10">
            <div className="relative w-full overflow-hidden rounded-[min(1vw,12px)]">
              <img
                src={signupImage}
                alt="A minimalist, softly lit modern lounge corner"
                className="aspect-4/5 w-full object-cover"
                width={1024}
                height={1280}
                loading="lazy"
              />
            </div>
          </div>

          {/* Decorative subtle glow */}
          <div className="absolute -bottom-24 -left-24 size-64 rounded-full bg-secondary-foreground/5 blur-3xl" />
        </section>

        {/* Form Panel */}
        <section className="flex flex-col justify-center p-8 sm:p-12">
          <div className="mx-auto w-full max-w-[320px]">
            <header className="mb-8 space-y-2">
              <h2 className="text-xl font-medium tracking-tight text-card-foreground">
                Create your account
              </h2>
              <p className="text-sm text-muted-foreground text-pretty">
                Enter your details to claim your spot in the lobby.
              </p>
            </header>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-1.5">
                <Label
                  htmlFor="email"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@work.com"
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-xs text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="username"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Username
                </Label>
                <Input
                  id="username"
                  placeholder="arcane_dev"
                  aria-invalid={!!errors.username}
                  {...register("username")}
                />
                {errors.username && (
                  <p className="text-xs text-destructive">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="password"
                  className="text-xs uppercase tracking-wider text-muted-foreground"
                >
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  aria-invalid={!!errors.password}
                  {...register("password")}
                />
                {errors.password && (
                  <p className="text-xs text-destructive">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex items-start gap-2.5">
                  <Controller
                    control={control}
                    name="terms"
                    render={({ field }) => (
                      <Checkbox
                        id="terms"
                        ref={field.ref}
                        checked={field.value}
                        onCheckedChange={(checked) =>
                          field.onChange(checked === true)
                        }
                        className="mt-0.5 border-border/80 data-[state=checked]:bg-foreground data-[state=checked]:text-primary-foreground"
                      />
                    )}
                  />
                  <Label
                    htmlFor="terms"
                    className="text-xs leading-relaxed text-muted-foreground"
                  >
                    I agree to the{" "}
                    <Link
                      to="/signup"
                      className="text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/signup"
                      className="text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </Label>
                </div>
                {errors.terms && (
                  <p className="pl-6 text-xs text-destructive">
                    {errors.terms.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="mt-6 w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating account…" : "Create account"}
              </Button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center px-1">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-card px-2 text-xs uppercase tracking-widest text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="gap-2 font-medium">
                <GitHubIcon className="size-4 shrink-0" />
                <span>GitHub</span>
              </Button>
              <Button variant="outline" className="gap-2 font-medium">
                <GoogleIcon className="size-4 shrink-0" />
                <span>Google</span>
              </Button>
            </div>

            <footer className="mt-10 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground"
                >
                  Sign in
                </Link>
              </p>
            </footer>
          </div>
        </section>
      </main>

      {/* Subtle helper footer */}
      <nav className="fixed bottom-8 flex gap-6 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground/60">
        <Link to="/" className="hover:text-foreground">
          Privacy
        </Link>
        <Link to="/" className="hover:text-foreground">
          Terms
        </Link>
        <Link to="/" className="hover:text-foreground">
          Status
        </Link>
      </nav>
    </div>
  );
}
