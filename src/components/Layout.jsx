import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex h-full flex-col justify-between bg-(--color-background)">
      <header className="flex h-1/7 w-full items-center justify-center bg-(--color-primary) shadow-[0_40px_20px_var(--shadow-primary)]">
        <div>
          <p className="text-5xl text-white">Welcome</p>
        </div>
      </header>
      <Outlet />
      <footer></footer>
    </div>
  );
}
