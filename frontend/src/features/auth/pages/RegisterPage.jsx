import { useForm } from "react-hook-form";
import "./auth-pages.css";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

function RegisterPage() {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm();

  const { loading, error, handleRegister } = useAuth();

  const navigate = useNavigate();
  const handleOnSubmit = (data) => {
    console.log("Form submitted:", data);

    const { displayName, email, password } = data;

    handleRegister({ name: displayName, email, password }).then(
      (res) => res.statusCode === 201 && navigate("/"),
    );

    //handleRegister(data);
  };

  return (
    <main className="auth-page">
      <div className="auth-frame">
        <section className="auth-story" aria-label="About Gather">
          <a className="brand" href="/" aria-label="Gather home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d="M7 8.5A3.5 3.5 0 0 1 10.5 5h11A3.5 3.5 0 0 1 25 8.5v9a3.5 3.5 0 0 1-3.5 3.5h-5.7l-5.1 4.1c-.7.6-1.7.1-1.7-.8V21A3.5 3.5 0 0 1 7 17.5v-9Z"
                  fill="currentColor"
                />
                <circle cx="12" cy="13" r="1.5" fill="#222248" />
                <circle cx="16" cy="13" r="1.5" fill="#222248" />
                <circle cx="20" cy="13" r="1.5" fill="#222248" />
              </svg>
            </span>
            <span>gather</span>
          </a>

          <div className="story-copy">
            <span className="eyebrow">FIND YOUR PEOPLE</span>
            <h1>Your next favorite corner of the internet.</h1>
            <p>
              Join a community, start a conversation, and make this space your
              own.
            </p>
          </div>

          <div className="community-card welcome-card" aria-hidden="true">
            <div className="welcome-orbit orbit-one" />
            <div className="welcome-orbit orbit-two" />
            <div className="welcome-icon">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M10 13a5 5 0 0 1 5-5h18a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5h-9l-8 6v-6a5 5 0 0 1-6-5V13Z"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <circle cx="19" cy="21" r="1.8" fill="currentColor" />
                <circle cx="24" cy="21" r="1.8" fill="currentColor" />
                <circle cx="29" cy="21" r="1.8" fill="currentColor" />
              </svg>
            </div>
            <strong>There’s a place for you here.</strong>
            <span>Come on in — we saved you a seat.</span>
            <div className="welcome-avatars">
              <span className="avatar avatar-peach">J</span>
              <span className="avatar avatar-lilac">M</span>
              <span className="avatar avatar-mint">A</span>
              <span className="avatar avatar-yellow">+</span>
            </div>
          </div>
          <span className="story-sparkle sparkle-one" aria-hidden="true">
            ✳
          </span>
          <span className="story-sparkle sparkle-two" aria-hidden="true">
            ✦
          </span>
        </section>

        <section className="auth-form-panel">
          <div className="mobile-brand">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d="M7 8.5A3.5 3.5 0 0 1 10.5 5h11A3.5 3.5 0 0 1 25 8.5v9a3.5 3.5 0 0 1-3.5 3.5h-5.7l-5.1 4.1c-.7.6-1.7.1-1.7-.8V21A3.5 3.5 0 0 1 7 17.5v-9Z"
                  fill="currentColor"
                />
                <circle cx="12" cy="13" r="1.5" fill="#222248" />
                <circle cx="16" cy="13" r="1.5" fill="#222248" />
                <circle cx="20" cy="13" r="1.5" fill="#222248" />
              </svg>
            </span>
            <span>gather</span>
          </div>
          <div className="auth-form-content register-content">
            <div className="form-heading">
              <span className="form-kicker">MAKE YOURSELF AT HOME</span>
              <h2>Create account</h2>
              <p>It only takes a minute to find your people.</p>
            </div>

            <form onSubmit={handleSubmit(handleOnSubmit)} noValidate>
              <div className="field">
                <label htmlFor="register-name">Display name</label>
                <input
                  id="register-name"
                  type="text"
                  autoComplete="name"
                  placeholder="What should we call you?"
                  aria-invalid={Boolean(errors.displayName)}
                  aria-describedby={
                    errors.displayName ? "register-name-error" : undefined
                  }
                  {...register("displayName", {
                    required: "Please enter a display name.",
                    minLength: {
                      value: 2,
                      message: "Your name must be at least 2 characters.",
                    },
                  })}
                />
                {errors.displayName && (
                  <span
                    className="field-error"
                    id="register-name-error"
                    role="alert"
                  >
                    {errors.displayName.message}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="register-email">Email address</label>
                <input
                  id="register-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "register-email-error" : undefined
                  }
                  {...register("email", {
                    required: "Please enter your email address.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address.",
                    },
                  })}
                />
                {errors.email && (
                  <span
                    className="field-error"
                    id="register-email-error"
                    role="alert"
                  >
                    {errors.email.message}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="register-password">Password</label>
                <input
                  id="register-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "register-password-error" : undefined
                  }
                  {...register("password", {
                    required: "Please create a password.",
                    minLength: {
                      value: 8,
                      message: "Your password must be at least 8 characters.",
                    },
                  })}
                />
                {errors.password && (
                  <span
                    className="field-error"
                    id="register-password-error"
                    role="alert"
                  >
                    {errors.password.message}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="register-confirm-password">
                  Confirm password
                </label>
                <input
                  id="register-confirm-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter your password again"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={
                    errors.confirmPassword
                      ? "register-confirm-password-error"
                      : undefined
                  }
                  {...register("confirmPassword", {
                    required: "Please confirm your password.",
                    validate: (value) =>
                      value === getValues("password") ||
                      "Passwords do not match.",
                  })}
                />
                {errors.confirmPassword && (
                  <span
                    className="field-error"
                    id="register-confirm-password-error"
                    role="alert"
                  >
                    {errors.confirmPassword.message}
                  </span>
                )}
              </div>

              <label className="check-row terms-row">
                <input
                  type="checkbox"
                  {...register("agreeToTerms", {
                    required: "Please agree to continue.",
                  })}
                />
                <span className="check-box" aria-hidden="true" />
                <span>
                  I agree to the <a href="#terms">Terms</a> and{" "}
                  <a href="#privacy">Privacy Policy</a>
                </span>
              </label>
              {errors.agreeToTerms && (
                <span className="field-error terms-error" role="alert">
                  {errors.agreeToTerms.message}
                </span>
              )}

              <button className="primary-button" type="submit">
                Create account <span aria-hidden="true">↗</span>
              </button>
            </form>

            <p className="auth-switch">
              Already have an account? <a href="/login">Sign in</a>
            </p>
            <div className="form-footnote">
              <span className="footnote-line" />
              <span>YOUR SPACE IS WAITING</span>
              <span className="footnote-line" />
            </div>
          </div>
        </section>
      </div>
      <p className="page-caption">A little closer, wherever you are.</p>
    </main>
  );
}

export default RegisterPage;
