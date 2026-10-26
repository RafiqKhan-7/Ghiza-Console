import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../App.css"
function Login() {
  const [formData, setFormData] = useState({ email: "", password: "", });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value, });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }
    else if (formData.password.length < 8) {
      setError("password must be at least 8 charactors");
    }
    else {
      let localData = JSON.parse(localStorage.getItem("localData") || "[]");
      if (!Array.isArray(localData)) {
        localData = [];
      }
      const userData = {
        email: formData.email.trim(),
        password: formData.password,
      }

      localData.push(userData);
      localStorage.setItem("localData", JSON.stringify(localData));
      setError("");
      localStorage.setItem("isLoggedIn", "true");
      navigate("/", { replace: true });
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        <section className="relative hidden flex-col overflow-hidden bg-(--brand) px-10 py-16 text-white md:flex lg:px-20">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative z-10 flex flex-col gap-y-30">
            <div>
              <span className="mb-6 inline-flex rounded-md bg-white/5 px-4 py-2 text-xs font-bold tracking-[2px] text-(--brand-soft)">GHIZA CONSOLE</span>
              <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight lg:text-4xl"> One console, three levels of access.</h1>
              <p className="max-w-lg text-md text-base leading-8 text-slate-200">
                Super admins run the platform. Owners run their restaurant.
                Branch managers run the shift. Everyone signs in here — the
                console decides what they see.</p>
            </div>
            <div className="mt-10 flex max-w-lg flex-col">
              <div className="flex items-start gap-3 text-md leading-7 text-slate-200">
                <span className="text-xl text-(--warn)">•</span>
                <p>Orders, menu, discount codes, users, reviews and payouts
                  in one place</p>
              </div>
              <div className="flex items-start gap-3 text-md leading-7 text-slate-200">
                <span className="text-xl text-(--warn)">•</span>
                <p> Every action is scoped to the signed-in role and restaurant</p>
              </div>
            </div>
          </div>
        </section>
        <section className="flex items-center justify-center bg-white px-6 py-12 sm:px-10 lg:px-16">
          <div className="w-full max-w-md">
            <div className="mb-9 md:hidden">
              <span className="mb-6 block text-xs font-bold tracking-[2px] text-sky-600">GHIZA CONSOLE</span>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight text-slate-900">Sign in to turn your kitchen </h2>
              <p className="text-sm leading-7 text-slate-500">
                Accept orders, change stock and check payouts from your phone.</p>
            </div>
            <div className="mb-8 hidden md:block">
              <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900"> Sign in</h2>
              <p className="text-sm leading-6 text-slate-500">Sign in to access your console.</p>
            </div>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="mb-2 block text-[11px] font-bold tracking-[1.2px] text-slate-700">WORK EMAIL</label>
                <input id="email" type="email" name="email" value={formData.email}
                  onChange={handleChange} placeholder="Enter your email" autoComplete="username" className="h-13 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-sky-600 focus:bg-white focus:ring-4 focus:ring-sky-600/10" />
              </div>
              <div>
                <label htmlFor="password" className="mb-2 block text-[11px] font-bold tracking-[1.2px] text-slate-700"> PASSWORD</label>
                <input id="password" type="password" name="password" placeholder="Enter your password"
                  autoComplete="current-password" value={formData.password}
                  onChange={handleChange} className="h-13 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-sky-600 focus:bg-white focus:ring-4 focus:ring-sky-600/10" />
              </div>
              <button type="submit" className="h-13 w-full rounded-lg bg-[#0774b8] text-sm font-bold text-white transition hover:bg-[#055b91] focus:outline-none focus:ring-4 focus:ring-sky-600/20 active:scale-[0.99]"
              >Login</button>
              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}
            </form>
            <p className="mt-7 text-xs leading-6 text-slate-500">Forgot your password?{" "}<a href="#" className="font-semibold text-[#0774b8] hover:underline"> Ask your restaurant owner to resend the invite.</a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;
