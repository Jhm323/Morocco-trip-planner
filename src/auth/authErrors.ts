interface AuthErrorLike {
  code?: string;
  status?: number;
  message?: string;
}

const MESSAGES: Record<string, string> = {
  invalid_credentials: "That email and password don't match.",
  over_email_send_rate_limit: "Too many sign-in emails sent recently. Use your password, or try the link again in an hour.",
  over_request_rate_limit: "Too many attempts. Wait a minute and try again.",
  email_not_confirmed: "This account isn't confirmed yet. Confirm it in Supabase under Authentication > Users.",
  otp_disabled: "Email links aren't enabled for this account. Use your password.",
  signup_disabled: "This email doesn't have an account yet. Ask for one to be created in Supabase.",
  user_not_found: "This email doesn't have an account yet. Ask for one to be created in Supabase.",
};

// Turns Supabase auth errors into something actionable instead of a generic "try again".
export const friendlyAuthError = (error: AuthErrorLike): string => {
  if (error.code && MESSAGES[error.code]) return MESSAGES[error.code] as string;
  if (error.status === 429) return MESSAGES.over_request_rate_limit as string;
  return error.message ? `Sign-in failed: ${error.message}` : "Sign-in failed. Try again.";
};
