import { Outlet, NavLink } from "react-router";

function Home1_Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-16 items-center border-b px-6 justify-between">
        <div className="text-2xl font-bold text-left">ヤッホーフリマ</div>
        <div className="flex items-center gap-4">
          <NavLink to="/login" className="text-base font-slim">
            ログイン
          </NavLink>
          <NavLink to="signin" className="text-base font-slim">
            サインイン
          </NavLink>
          <div className="rounded-md text-base font-bold text-center">出品</div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Home1_Layout;
