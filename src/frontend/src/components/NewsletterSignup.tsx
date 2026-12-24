import React, { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// Public Brevo form endpoint (double opt-in). No API key involved.
const BREVO_FORM_URL =
  "https://e3c77973.sibforms.com/serve/MUIFAPngxF2kD7UYnzp5DoKPbGzZHFP-aY9fMwbsDWTo6Axqpc5OAmbCKhQVEfdCwAZxQ_gOnofXYFtI5FNQ8aHtdNicyPfmpOAC2t_Mbjr8rkSB2ULj6tw3rnMeuv9VdC4AIiAKsh81VN7TEhyj8OB8ICrDnIj_VsTEP5prS9Z_T8Aroa3HbqrxXlWUmgagLQkxQcRpsoDQNs2fEQ==";

type Status = "idle" | "submitting" | "success" | "error";

interface NewsletterSignupProps {
  /** "footer" = compact, for the dark site footer. "guide" = boxed, for the end of a guide. "hero" = white card, for the homepage hero. "header" = small card (desktop) / tap-to-open line (phone, tablet) for page headers. */
  variant?: "footer" | "guide" | "hero" | "header";
  /** "header" variant only: sit centered under the header content instead of on the right. */
  centered?: boolean;
}

export default function NewsletterSignup({ variant = "guide", centered = false }: NewsletterSignupProps) {
  const id = useId();
  const emailId = `${id}-email`;
  const headingId = `${id}-heading`;
  const [status, setStatus] = useState<Status>("idle");
  const isFooter = variant === "footer";
  const isHero = variant === "hero";
  const isHeader = variant === "header";
  const { pathname } = useLocation();
  // The archive link is left off the header variant and off the newsletter pages themselves.
  const showPastIssues = !isHeader && !pathname.startsWith("/newsletter");
  const panelId = `${id}-panel`;
  const [open, setOpen] = useState(false);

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

  const formOrSuccess = status === "success" ? (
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
              className={`sm:flex-1 min-w-0 h-10 rounded-md border border-gray-300 bg-white px-3 ${isHero || isHeader ? "text-base" : "text-sm"} text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500`}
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
      );

  if (isHeader) {
    return (
      <div
        className={
          centered
            ? "mt-3 xl:mt-6 xl:flex xl:justify-center"
            : "mt-3 xl:mt-0 xl:absolute xl:inset-0 xl:pointer-events-none"
        }
      >
        <div
          className={
            centered
              ? ""
              : "xl:max-w-7xl xl:mx-auto xl:px-6 xl:h-full xl:flex xl:items-center xl:justify-end"
          }
        >
          <section
            aria-labelledby={headingId}
            className="bg-white text-left text-gray-900 rounded-lg shadow-lg xl:w-[380px] xl:p-3 xl:pointer-events-auto"
          >
            <h4 id={headingId} className="hidden xl:block text-base font-bold text-gray-900 mb-1">
              Get FLASpoint
            </h4>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((o) => !o)}
              className="xl:hidden w-full min-h-[44px] px-4 py-2 flex items-center justify-between gap-3 text-left text-sm sm:text-base font-semibold text-gray-900 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <span>Get FLASpoint, our free newsletter</span>
              <ChevronDown
                aria-hidden="true"
                className={`w-5 h-5 flex-shrink-0 text-teal-700 transition-transform ${open ? "rotate-180" : ""}`}
              />
            </button>
            <div id={panelId} className={`${open ? "block" : "hidden"} xl:block px-4 pb-4 xl:p-0`}>
              <p className="text-gray-700 text-sm xl:text-[13px] mb-3 xl:mb-2">
                Florida autism news and deadlines. Free, every two weeks.
              </p>
              {formOrSuccess}
            </div>
          </section>
        </div>
      </div>
    );
  }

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

      {formOrSuccess}
      {showPastIssues && (
        <p className="mt-2 text-xs sm:text-sm">
          <Link
            to="/newsletter"
            className={
              isFooter
                ? "text-blue-100 underline hover:text-white"
                : "text-teal-700 underline hover:text-teal-800"
            }
          >
            See past issues
          </Link>
        </p>
      )}
    </section>
  );
}
