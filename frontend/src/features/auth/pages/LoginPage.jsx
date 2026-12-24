import { useForm } from "react-hook-form";
import "./auth-pages.css";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const { loading, error, handleLogin } = useAuth();
  const handleOnSubmit = (data) => {
    console.log("Form submitted:", data);
    handleLogin(data).then((res) =>
      res.statusCode === 200 ? navigate("/") : null,
    );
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
            <span className="eyebrow">YOUR PEOPLE, YOUR PLACE</span>
            <h1>Good things happen when we gather.</h1>
            <p>
              Make room for the conversations, communities, and little moments
              that make your day.
            </p>
          </div>

          <div className="community-card" aria-hidden="true">
            <div className="community-card-top">
              <span className="online-indicator" />
              <span>the good stuff</span>
              <span className="member-count">● 2.4k</span>
            </div>
            <div className="message-row">
              <span className="avatar avatar-peach">J</span>
              <div>
                <strong>jules</strong>
                <p>anyone up for a little creative night?</p>
              </div>
              <span className="message-time">now</span>
            </div>
            <div className="message-row">
              <span className="avatar avatar-lilac">M</span>
              <div>
                <strong>morgan</strong>
                <p>always ✨ I’ll bring the snacks</p>
              </div>
              <span className="message-time">1m</span>
            </div>
            <div className="typing-line">
              <span className="typing-dots">
                <i />
                <i />
                <i />
              </span>
              <span>someone’s typing</span>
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
          <div className="auth-form-content">
            <div className="form-heading">
              <span className="form-kicker">WELCOME BACK</span>
              <h2>Sign in</h2>
              <p>Pick up right where your people are.</p>
            </div>

            <form onSubmit={handleSubmit(handleOnSubmit)} noValidate>
              <div className="field">
                <label htmlFor="login-email">Email address</label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "login-email-error" : undefined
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
                    id="login-email-error"
                    role="alert"
                  >
                    {errors.email.message}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "login-password-error" : undefined
                  }
                  {...register("password", {
                    required: "Please enter your password.",
                  })}
                />
                {errors.password && (
                  <span
                    className="field-error"
                    id="login-password-error"
                    role="alert"
                  >
                    {errors.password.message}
                  </span>
                )}
              </div>

              <label className="check-row">
                <input type="checkbox" {...register("rememberMe")} />
                <span className="check-box" aria-hidden="true" />
                <span>Keep me signed in</span>
              </label>

              <button className="primary-button" type="submit">
                Sign in <span aria-hidden="true">↗</span>
              </button>
            </form>

            <p className="auth-switch">
              New around here? <a href="/register">Create an account</a>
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

export default LoginPage;
