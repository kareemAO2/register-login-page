import { useNavigate } from "react-router-dom";
export default function Login() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="rounded-2xl bg-(--color-primary-light) p-6 text-(--color-text-primary) shadow-xl">
        <form className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              className="bg-(--color-surface) p-1 shadow-[inset_0_0_4px_var(--shadow-input)]"
              type="text"
            />
          </div>
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className="bg-(--color-surface) p-1 shadow-[inset_0_0_4px_var(--shadow-input)]"
              type="password"
            />
          </div>
          <button
            type="submit"
            className="ml-auto rounded-2xl bg-(--color-primary-dark) px-4 py-2 text-white transition-colors hover:bg-[var(--color-primary)]"
          >
            Log in
          </button>
        </form>
        <hr className="mt-2" />
        <div className="mt-2 flex items-center">
          <label
            htmlFor="login"
            className="ml-auto cursor-pointer rounded-2xl p-2 transition-shadow hover:shadow-[0_0_10px_var(--shadow-input)]"
            onClick={() => navigate("/register")}
          >
            Create new account
          </label>
        </div>
      </div>
    </div>
  );
}
