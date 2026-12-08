"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveSelectedCompanies } from "../../hooks/useStockApi";

type StartGameButtonProps = {
  companyIds: number[];
};

export default function StartGameButton({ companyIds }: StartGameButtonProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function startGame() {
    setSaving(true);
    setError("");
    try {
      const game = await saveSelectedCompanies(companyIds);
      const searchParams = new URLSearchParams({
        game: game.game_id,
        startedAt: game.started_at,
        duration: String(game.duration_seconds),
        companies: companyIds.join(","),
      });
      router.push(`/simulator?${searchParams.toString()}`);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "ゲームを開始できませんでした。",
      );
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-2 max-[560px]:w-full">
      {error ? (
        <p className="m-0 text-right text-[12px] text-[#F5C451]" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="button"
        onClick={startGame}
        disabled={saving}
        className="inline-flex min-h-11 min-w-[170px] cursor-pointer items-center justify-center rounded-[9px] border border-[#F5C451] bg-[#F5C451] px-[18px] py-3 text-center text-[14px] font-bold text-black hover:bg-black hover:text-[#F5C451] disabled:cursor-not-allowed disabled:opacity-50 max-[560px]:w-full"
      >
        {saving ? "保存中..." : "ゲーム開始"}
      </button>
    </div>
  );
}
