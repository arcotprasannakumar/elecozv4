import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f3f5f9]">
      <Navbar />

      <main className="page-main py-8 md:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.96fr]">
          <section className="hero-panel elevated-panel hidden overflow-hidden p-8 lg:block xl:p-10">
            <p className="eyebrow">Welcome Back</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#111827]">
              Sign in and continue your buying journey with a cleaner storefront account flow.
            </h1>
            <p className="muted-copy mt-5 max-w-lg text-base">
              Revisit saved items, move back into product browsing quickly, and keep your shopping actions organized.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="pastel-blue-surface rounded-[24px] border p-5">
                <h2 className="text-lg font-semibold text-[#111827]">Faster access</h2>
                <p className="mt-2 text-sm leading-6 text-[#5f6b7a]">
                  Return to categories, products, and saved actions with less friction.
                </p>
              </div>

              <div className="pastel-green-surface rounded-[24px] border p-5">
                <h2 className="text-lg font-semibold text-[#111827]">Simple and safe</h2>
                <p className="mt-2 text-sm leading-6 text-[#5f6b7a]">
                  This screen stays frontend-only while matching the rest of the storefront.
                </p>
              </div>
            </div>

            <div className="pastel-lavender-surface mt-8 rounded-[24px] border px-5 py-4">
              <p className="text-sm font-semibold text-[#111827]">Trust note</p>
              <p className="mt-2 text-sm leading-6 text-[#5f6b7a]">
                Account screens are demo-only and safe to explore without backend dependencies.
              </p>
            </div>
          </section>

          <section className="section-panel mx-auto w-full max-w-md p-6 sm:p-8">
            <div className="mb-8 text-center sm:text-left">
              <p className="eyebrow">Account Access</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#111827]">
                Login
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#667085]">
                Sign in to continue browsing products, managing saved items, and keeping your shopping flow connected.
              </p>
            </div>

            <form className="space-y-5">
              <div>
                <label className="label-text">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="input-field"
                />
                <p className="mt-2 text-xs leading-5 text-[#667085]">
                  Use any email format here. This screen is UI-only for now.
                </p>
              </div>

              <div>
                <label className="label-text">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="input-field"
                />
                <p className="mt-2 text-xs leading-5 text-[#667085]">
                  Password handling can be connected later when backend auth is added.
                </p>
              </div>

              <button type="button" className="primary-button w-full" disabled>
                Sign In
              </button>
            </form>

            <p className="mt-4 text-center text-xs leading-5 text-[#667085] sm:text-left">
              Sign-in remains UI-only in this demo, so the button stays disabled until backend auth is connected.
            </p>

            <div className="mt-6 rounded-[24px] border border-[#e2e8f0] bg-[#f8fafc] px-4 py-4 text-center text-sm text-[#667085]">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7b8695]">
                Need an account?
              </p>
              Don&apos;t have an account?{" "}
              <Link to="/register" className="text-link">
                Register
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default LoginPage;
