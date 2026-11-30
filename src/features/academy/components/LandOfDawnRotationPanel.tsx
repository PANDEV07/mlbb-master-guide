"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Info,
  Layers,
  Map as MapIcon,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import {
  LAND_OF_DAWN_LANDMARKS,
  ROLE_ROTATION_GUIDES,
  ROTATION_PHASE_TABS,
  getRoleRotationGuide,
} from "../data/land-of-dawn-rotations";
import type { RankedModeId } from "../types/academy.types";
import type {
  MapLandmark,
  RotationPhaseId,
  RotationRoleId,
} from "../types/rotation-map.types";
import { LandOfDawnSvgMap } from "./LandOfDawnSvgMap";

interface LandOfDawnRotationPanelProps {
  selectedRankedMode: RankedModeId;
  selectedRankedModeLabel: string;
}

export function LandOfDawnRotationPanel({
  selectedRankedMode,
  selectedRankedModeLabel,
}: LandOfDawnRotationPanelProps) {
  const [selectedRoleId, setSelectedRoleId] = useState<RotationRoleId | "ALL">(
    "JUNGLER",
  );
  const [phase, setPhase] = useState<RotationPhaseId>("EARLY");
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLandmarks, setShowLandmarks] = useState(true);
  const [selectedLandmark, setSelectedLandmark] = useState<MapLandmark | null>(
    LAND_OF_DAWN_LANDMARKS.find((l) => l.id === "turtle-pit") ?? null,
  );

  const showAllRoles = selectedRoleId === "ALL";
  const activeRole = useMemo(
    () => (showAllRoles ? null : getRoleRotationGuide(selectedRoleId)),
    [selectedRoleId, showAllRoles],
  );
  const activePhasePlan = activeRole ? activeRole.phases[phase] : null;
  const steps = activePhasePlan?.steps ?? [];
  const currentStep = steps[activeStepIndex] ?? steps[0] ?? null;

  // Reset indeks langkah & pause ketika role atau fase berubah
  const handleChangeRole = (next: RotationRoleId | "ALL") => {
    setSelectedRoleId(next);
    setActiveStepIndex(0);
    setIsPlaying(false);
  };

  const handleChangePhase = (next: RotationPhaseId) => {
    setPhase(next);
    setActiveStepIndex(0);
    setIsPlaying(false);
  };

  // Auto-play step-by-step animation di atas Peta Land of Dawn
  useEffect(() => {
    if (!isPlaying || showAllRoles || steps.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isPlaying, showAllRoles, steps.length]);

  const handleTogglePlay = () => {
    if (showAllRoles || steps.length <= 1) return;
    if (!isPlaying && activeStepIndex >= steps.length - 1) {
      setActiveStepIndex(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const activePhaseMeta =
    ROTATION_PHASE_TABS.find((t) => t.id === phase) ?? ROTATION_PHASE_TABS[0]!;

  return (
    <section aria-labelledby="lod-rotation-map-heading" className="space-y-4">
      <Surface elevated className="space-y-5 p-5 sm:p-6">
        {/* Header Seksi */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <MapIcon className="h-5 w-5 text-[#F5B83D]" aria-hidden="true" />
              <h2
                id="lod-rotation-map-heading"
                className="font-display text-xl text-[#E6EAF5] sm:text-2xl"
              >
                Peta Taktis Land of Dawn &amp; Alur Rotasi Setiap Role
              </h2>
            </div>
            <p className="max-w-3xl text-xs leading-relaxed text-[#9AA6C4]">
              Visualisasi interaktif pergerakan 5 role utama di Land of Dawn dari
              Early, Mid, hingga Late Game — lengkap dengan titik objektif (Buff,
              Lithowanderer, Turtle, Lord) serta penyesuaian aman untuk{" "}
              <b className="text-[#F5B83D]">{selectedRankedModeLabel}</b>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="gold">5 Role · 3 Fase</Badge>
            <Badge tone="blue">Interpretasi Strategis</Badge>
          </div>
        </div>

        {/* Selector 5 Role + Mode Semua Role */}
        <div className="space-y-3">
          <div
            role="tablist"
            aria-label="Pilih Role untuk Alur Rotasi"
            className="flex flex-wrap gap-2"
          >
            {ROLE_ROTATION_GUIDES.map((role) => {
              const active = selectedRoleId === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleChangeRole(role.id)}
                  className={cn(
                    "font-display inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 text-xs font-bold transition",
                    active
                      ? "bg-[#121D38] text-[#E6EAF5] shadow-[0_0_16px_rgba(34,211,238,0.2)]"
                      : "border-white/12 bg-[#0A0E1A] text-[#9AA6C4] hover:border-white/30 hover:text-[#E6EAF5]",
                  )}
                  style={
                    active
                      ? { borderColor: role.color, color: role.color }
                      : undefined
                  }
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: role.color }}
                  />
                  <span>{role.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              role="tab"
              aria-selected={showAllRoles}
              onClick={() => handleChangeRole("ALL")}
              className={cn(
                "font-display inline-flex cursor-pointer items-center gap-1.5 border px-3.5 py-2 text-xs font-bold transition",
                showAllRoles
                  ? "border-[#F5B83D] bg-[#F5B83D] text-[#0A0E1A]"
                  : "border-[#F5B83D]/35 bg-[#0A0E1A] text-[#F5B83D] hover:border-[#F5B83D]",
              )}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Semua Role (Sinergi 5-Man)
            </button>
          </div>

          {/* Selector 3 Fase + Kontrol Simulasi */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              {ROTATION_PHASE_TABS.map((tab) => {
                const active = phase === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleChangePhase(tab.id)}
                    className={cn(
                      "cursor-pointer border px-3 py-1.5 text-xs transition",
                      active
                        ? "border-[#22D3EE] bg-[#22D3EE]/15 font-semibold text-[#22D3EE]"
                        : "border-white/10 bg-[#0A0E1A] text-[#9AA6C4] hover:border-white/25 hover:text-[#E6EAF5]",
                    )}
                  >
                    <span className="font-display">{tab.label}</span>
                    <span className="ml-1.5 text-[10px] opacity-80">
                      ({tab.timeRange})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {!showAllRoles && (
                <>
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="mlbb-btn-chamfer font-display inline-flex cursor-pointer items-center gap-1.5 bg-[#F5B83D] px-3.5 py-1.5 text-xs font-extrabold text-[#0A0E1A] transition hover:bg-[#fbca5c]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        Jeda
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        Putar Rotasi
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Langkah sebelumnya"
                    disabled={activeStepIndex <= 0}
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStepIndex((i) => Math.max(0, i - 1));
                    }}
                    className="inline-flex cursor-pointer items-center border border-white/15 bg-[#0A0E1A] p-1.5 text-[#E6EAF5] transition hover:border-[#22D3EE] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Langkah berikutnya"
                    disabled={activeStepIndex >= steps.length - 1}
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStepIndex((i) =>
                        Math.min(steps.length - 1, i + 1),
                      );
                    }}
                    className="inline-flex cursor-pointer items-center border border-white/15 bg-[#0A0E1A] p-1.5 text-[#E6EAF5] transition hover:border-[#22D3EE] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Ulangi dari langkah 1"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStepIndex(0);
                    }}
                    className="inline-flex cursor-pointer items-center border border-white/15 bg-[#0A0E1A] p-1.5 text-[#9AA6C4] transition hover:border-[#F5B83D] hover:text-[#F5B83D]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setShowLandmarks((v) => !v)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 border px-2.5 py-1.5 text-[11px] transition",
                  showLandmarks
                    ? "border-[#4ADE80]/40 bg-[#4ADE80]/10 text-[#4ADE80]"
                    : "border-white/15 bg-[#0A0E1A] text-[#9AA6C4]",
                )}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Label Peta
              </button>
            </div>
          </div>
        </div>

        {/* Grid Utama: Peta Asli Land of Dawn (Atas/Kiri Lebih Lebar) + Playbook Rotasi */}
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] xl:items-start">
          {/* Kolom Kiri: Peta + Info Landmark */}
          <div className="space-y-3">
            <LandOfDawnSvgMap
              activeRole={activeRole}
              showAllRoles={showAllRoles}
              phase={phase}
              activeStepIndex={activeStepIndex}
              selectedLandmarkId={selectedLandmark?.id ?? null}
              showLandmarks={showLandmarks}
              onSelectStep={(idx) => {
                setIsPlaying(false);
                setActiveStepIndex(idx);
              }}
              onSelectLandmark={(lm) => setSelectedLandmark(lm)}
            />

            {/* Legenda Peta Ringkas */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border border-white/10 bg-[#0A0E1A] px-3 py-2 text-[10px] text-[#9AA6C4]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]" />
                Pit Turtle (02:00)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F5B83D]" />
                Pit Lord (08:00)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#A78BFA]" />
                Purple Buff
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FB923C]" />
                Orange Buff
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4ADE80]" />
                Litho / Crab
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#15803D]" />
                Semak Kunci
              </span>
            </div>

            {/* Detail Landmark yang Diklik */}
            {selectedLandmark && (
              <div className="border border-[#22D3EE]/30 bg-[#0B1224] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E6EAF5]">
                    <Info
                      className="h-3.5 w-3.5 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <span>{selectedLandmark.label}</span>
                  </div>
                  <span className="font-display bg-[#F5B83D]/15 px-2 py-0.5 text-[10px] text-[#F5B83D]">
                    {selectedLandmark.spawnNote}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9AA6C4]">
                  {selectedLandmark.description}
                </p>
              </div>
            )}

            <p className="text-[10px] text-[#64748B]">
              Catatan peta: Menggunakan peta resmi Land of Dawn (Sanctum Island)
              dengan orientasi Blue Side (bawah-kiri), Gold Lane ($) di atas-kiri,
              EXP Lane (Σ) di bawah-kanan, Pit Lord di sungai atas, dan Pit Turtle di
              sungai bawah. Bila Turtle 1 muncul di atas, posisi EXP &amp; Gold Lane
              saling bertukar.
            </p>
          </div>

          {/* Kolom Kanan: Penjelasan Alur Rotasi */}
          <div className="space-y-4">
            {showAllRoles ? (
              /* Ringkasan Sinergi 5 Role Sekaligus */
              <div className="space-y-3">
                <div className="border border-[#F5B83D]/40 bg-[#0A0E1A] p-4">
                  <h3 className="font-display text-base text-[#F5B83D]">
                    SINERGI ROTASI 5 ROLE — {activePhaseMeta.label.toUpperCase()} (
                    {activePhaseMeta.timeRange})
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                    {activePhaseMeta.summary} Klik salah satu role di bawah atau
                    pada tab di atas untuk memutar langkah detailnya satu per satu.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {ROLE_ROTATION_GUIDES.map((role) => {
                    const plan = role.phases[phase];
                    return (
                      <button
                        key={`overview-${role.id}`}
                        type="button"
                        onClick={() => handleChangeRole(role.id)}
                        className="w-full cursor-pointer border border-white/10 bg-[#0A0E1A] p-3.5 text-left transition hover:border-[#22D3EE]/50"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-3 w-3 rounded-full"
                              style={{ backgroundColor: role.color }}
                            />
                            <span
                              className="font-display text-sm font-bold"
                              style={{ color: role.color }}
                            >
                              {role.label}
                            </span>
                            <span className="text-[11px] text-[#9AA6C4]">
                              · {plan.phaseTitle}
                            </span>
                          </div>
                          <span className="font-display text-[10px] text-[#22D3EE]">
                            {plan.steps.length} Langkah →
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                          {plan.macroGoal}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {plan.steps.map((s) => (
                            <span
                              key={`${role.id}-${s.stepNumber}`}
                              className="border border-white/10 bg-[#101830] px-2 py-0.5 text-[10px] text-[#9AA6C4]"
                            >
                              {s.stepNumber}. {s.timeWindow} {s.zoneLabel}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              activeRole &&
              activePhasePlan && (
                <>
                  {/* Kartu Identitas Role & Tujuan Makro Fase */}
                  <div
                    className="border bg-[#0A0E1A] p-4"
                    style={{ borderColor: `${activeRole.color}66` }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Compass
                          className="h-4 w-4"
                          style={{ color: activeRole.color }}
                          aria-hidden="true"
                        />
                        <h3
                          className="font-display text-lg"
                          style={{ color: activeRole.color }}
                        >
                          {activeRole.label} — {activePhasePlan.phaseTitle}
                        </h3>
                      </div>
                      <span className="font-display bg-white/8 px-2 py-0.5 text-[11px] text-[#E6EAF5]">
                        {activePhasePlan.timeRange}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                      {activePhasePlan.macroGoal}
                    </p>
                    <p className="mt-2 border-t border-white/10 pt-2 text-[11px] text-[#9AA6C4]">
                      <b className="text-[#E6EAF5]">Peran Utama:</b>{" "}
                      {activeRole.keyResponsibility}
                    </p>
                  </div>

                  {/* Daftar Langkah Klik-Langsung */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#9AA6C4] uppercase">
                      <span>Urutan Alur Rotasi ({steps.length} Titik)</span>
                      <span>Klik nomor untuk sorot di peta</span>
                    </div>

                    <div className="grid gap-1.5">
                      {steps.map((step, idx) => {
                        const isCurrent = idx === activeStepIndex;
                        return (
                          <button
                            key={`step-btn-${step.stepNumber}`}
                            type="button"
                            onClick={() => {
                              setIsPlaying(false);
                              setActiveStepIndex(idx);
                            }}
                            className={cn(
                              "flex cursor-pointer items-center gap-3 border px-3 py-2 text-left transition",
                              isCurrent
                                ? "bg-[#121D38] text-white"
                                : "border-white/10 bg-[#0A0E1A] text-[#9AA6C4] hover:border-white/25 hover:text-[#E6EAF5]",
                            )}
                            style={
                              isCurrent
                                ? { borderColor: activeRole.color }
                                : undefined
                            }
                          >
                            <span
                              className="font-display flex h-6 w-6 shrink-0 items-center justify-center text-xs font-extrabold"
                              style={{
                                backgroundColor: isCurrent
                                  ? activeRole.color
                                  : "#16213E",
                                color: isCurrent
                                  ? "#0A0E1A"
                                  : activeRole.color,
                              }}
                            >
                              {step.stepNumber}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="truncate text-xs font-semibold">
                                  {step.title}
                                </span>
                                <span className="font-display shrink-0 text-[11px] text-[#F5B83D]">
                                  {step.timeWindow}
                                </span>
                              </div>
                              <p className="truncate text-[10px] text-[#9AA6C4]">
                                {step.zoneLabel}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Kartu Detail Langkah Aktif */}
                  {currentStep && (
                    <div className="space-y-3 border border-[#22D3EE]/35 bg-[#0B1224] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                        <div>
                          <span
                            className="font-display text-xs font-bold"
                            style={{ color: activeRole.color }}
                          >
                            LANGKAH #{currentStep.stepNumber} ·{" "}
                            {currentStep.timeWindow} · {currentStep.zoneLabel}
                          </span>
                          <h4 className="mt-0.5 text-sm font-bold text-white">
                            {currentStep.title}
                          </h4>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs leading-relaxed">
                        <div className="flex items-start gap-2">
                          <Target
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]"
                            aria-hidden="true"
                          />
                          <p className="text-[#E6EAF5]">
                            <b className="text-[#22D3EE]">Tujuan:</b>{" "}
                            {currentStep.objective}
                          </p>
                        </div>

                        <p className="text-[#CBD5E1]">{currentStep.execution}</p>

                        {/* Adaptasi Sesuai Mode Ranked yang Sedang Dipilih di Akademi */}
                        <div className="border border-[#F5B83D]/35 bg-[#F5B83D]/8 p-2.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F5B83D]">
                            <ShieldCheck
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>
                              Adaptasi Aman untuk {selectedRankedModeLabel}:
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#E6EAF5]">
                            {currentStep.rankedModeNote[selectedRankedMode]}
                          </p>
                        </div>

                        {/* Kesalahan Umum */}
                        <div className="border border-[#E11D48]/35 bg-[#E11D48]/10 p-2.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#FDA4AF]">
                            <AlertTriangle
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Hindari Kesalahan Ini:</span>
                          </div>
                          <p className="mt-1 text-xs text-[#E6EAF5]">
                            {currentStep.avoidMistake}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )
            )}
          </div>
        </div>
      </Surface>
    </section>
  );
}
