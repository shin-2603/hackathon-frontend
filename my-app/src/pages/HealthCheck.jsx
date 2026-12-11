import { useState } from "react";
import { Database, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function HealthCheck() {
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "success" | "error"
  const [data, setData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const checkDbHealth = async () => {
    if (!API_BASE_URL) {
      setStatus("error");
      setErrorMessage("環境変数 VITE_API_BASE_URL が設定されていません。");
      return;
    }

    setStatus("loading");
    setData(null);
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/health/db`, {
        method: "GET",
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.detail || `HTTPエラー: ${res.status}`);
      }

      setData(json);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "通信エラー（CORS設定またはURLを確認してください）",
      );
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4 sm:p-6">
      <Card className="w-full max-w-md shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Database className="h-5 w-5 text-slate-700" />
            Cloud Run / DB 疎通確認
          </CardTitle>
          <CardDescription className="break-all text-xs sm:text-sm">
            接続先: {API_BASE_URL || "未設定"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Button
            onClick={checkDbHealth}
            disabled={status === "loading"}
            className="w-full"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                接続確認中...
              </>
            ) : (
              "/health/db をテストする"
            )}
          </Button>

          {status === "success" && (
            <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
              <div className="flex items-center gap-2 font-medium mb-1">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                CORS・DB接続ともに正常です
              </div>
              <pre className="overflow-x-auto text-xs bg-white/70 p-2 rounded">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          )}

          {status === "error" && (
            <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
              <div className="flex items-center gap-2 font-medium mb-1">
                <AlertCircle className="h-4 w-4 shrink-0" />
                接続に失敗しました
              </div>
              <p className="text-xs break-all">{errorMessage}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
