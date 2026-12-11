import { Outlet, NavLink } from "react-router";

function Home_Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-16 items-center border-b px-6 font-bold justify-between">
        <div className="text-2xl font-bold text-left">ヤッホーフリマ</div>
        <div className="items-center gap-2">
          <div className="text-base font-slim">ログイン</div>
          <div className="text-base font-slim">サインイン</div>
          <div className="rounded-md text-base font-medium text-center">
            出品
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Home_Layout;
