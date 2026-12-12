import React from "react";
import { NavLink } from "react-router";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
function Login() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-16 items-center border-b px-6 justify-between">
        <div className="text-2xl font-bold text-left">ヤッホーフリマ</div>
      </header>
      <main>
        <div>
          <h2>ログインページ</h2>
          <div></div>
          <div>
            <NavLink to="/signin">アカウントをお持ちでない方はこちら</NavLink>
            <NavLink to="/">ホームに戻る</NavLink>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;
