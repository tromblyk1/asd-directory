import React, { useId, useState } from "react";

// Public Brevo form endpoint (double opt-in). No API key involved.
const BREVO_FORM_URL =
  "https://e3c77973.sibforms.com/serve/MUIFAPngxF2kD7UYnzp5DoKPbGzZHFP-aY9fMwbsDWTo6Axqpc5OAmbCKhQVEfdCwAZxQ_gOnofXYFtI5FNQ8aHtdNicyPfmpOAC2t_Mbjr8rkSB2ULj6tw3rnMeuv9VdC4AIiAKsh81VN7TEhyj8OB8ICrDnIj_VsTEP5prS9Z_T8Aroa3HbqrxXlWUmgagLQkxQcRpsoDQNs2fEQ==";

type Status = "idle" | "submitting" | "success" | "error";

interface NewsletterSignupProps {
  /** "footer" = compact, for the dark site footer. "guide" = boxed, for the end of a guide. "hero" = white card, for the homepage hero. */
  variant?: "footer" | "guide" | "hero";
}

export default function NewsletterSignup({ variant = "guide" }: NewsletterSignupProps) {
  const id = useId();
  const emailId = `${id}-email`;
  const headingId = `${id}-heading`;
  const [status, setStatus] = useState<Status>("idle");
  const isFooter = variant === "footer";
  const isHero = variant === "hero";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    try {
      const res = await fetch(`${BREVO_FORM_URL}?isAjax=1`, {
        method: "POST",
        body: new FormData(e.currentTarget),
      });
      const data = await res.json();
      // Only report success when Brevo explicitly says it accepted the signup.
      setStatus(res.ok && data?.success === true ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      aria-labelledby={headingId}
      className={
        isFooter
          ? "mt-6"
          : isHero
          ? "p-5 sm:p-6 rounded-xl bg-white shadow-xl"
          : "mt-10 p-5 sm:p-6 rounded-lg border border-teal-200 bg-teal-50"
      }
    >
      <h4
        id={headingId}
        className={
          isFooter
            ? "font-semibold mb-2 text-base sm:text-lg text-white"
            : "text-xl font-bold text-gray-900 mb-2"
        }
      >
        {isHero ? "Get FLASpoint" : "FLASpoint"}
      </h4>
      <p
        className={
          isFooter
            ? "text-blue-100 text-sm mb-3"
            : "text-gray-700 text-sm sm:text-base mb-4"
        }
      >
        {isHero
          ? "Florida autism news, deadlines, and resources. Free, every two weeks."
          : "Florida autism news, resources, and updates that matter to families. Free, every two weeks."}
      </p>

      {status === "success" ? (
        <p
          role="status"
          className={
            isFooter
              ? "text-sm font-medium text-white"
              : "text-sm sm:text-base font-medium text-teal-800"
          }
        >
          Almost done. Check your email and click the link to confirm.
        </p>
      ) : (
        <form onSubmit={handleSubmit} action={BREVO_FORM_URL} method="POST">
          <div className="flex flex-col sm:flex-row gap-2">
            <label htmlFor={emailId} className="sr-only">
              Email address
            </label>
            <input
              id={emailId}
              type="email"
              name="EMAIL"
              required
              autoComplete="email"
              placeholder="Email address"
              className={`sm:flex-1 min-w-0 h-10 rounded-md border border-gray-300 bg-white px-3 ${isHero ? "text-base" : "text-sm"} text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500`}
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="h-10 px-4 rounded-md bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
            >
              Subscribe
            </button>
          </div>
          {/* Brevo spam trap: must be submitted empty, hidden from people and screen readers */}
          <div style={{ display: "none" }} aria-hidden="true">
            <input type="text" name="email_address_check" defaultValue="" tabIndex={-1} autoComplete="off" />
          </div>
          <input type="hidden" name="locale" value="en" />
          {status === "error" && (
            <p
              role="alert"
              className={
                isFooter
                  ? "mt-2 text-sm font-medium text-red-200"
                  : "mt-2 text-sm font-medium text-red-700"
              }
            >
              That didn't go through. Please try again.
            </p>
          )}
        </form>
      )}
    </section>
  );
}
