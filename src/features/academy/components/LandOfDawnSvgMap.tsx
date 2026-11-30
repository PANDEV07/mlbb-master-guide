"use client";

import Image from "next/image";
import {
  LAND_OF_DAWN_LANDMARKS,
  MAP_CANVAS_HEIGHT,
  MAP_CANVAS_WIDTH,
  ROLE_ROTATION_GUIDES,
} from "../data/land-of-dawn-rotations";
import type {
  MapLandmark,
  MapPoint,
  RoleRotationGuide,
  RotationPhaseId,
  RotationStep,
} from "../types/rotation-map.types";

interface LandOfDawnSvgMapProps {
  activeRole: RoleRotationGuide | null;
  showAllRoles: boolean;
  phase: RotationPhaseId;
  activeStepIndex: number;
  selectedLandmarkId: string | null;
  showLandmarks: boolean;
  onSelectStep: (stepIndex: number) => void;
  onSelectLandmark: (landmark: MapLandmark) => void;
}

function buildSegmentPath(
  from: MapPoint,
  to: MapPoint,
  control?: MapPoint,
): string {
  if (control) {
    return `M ${from.x} ${from.y} Q ${control.x} ${control.y} ${to.x} ${to.y}`;
  }
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const cx = midX - dy * 0.08;
  const cy = midY + dx * 0.08;
  return `M ${from.x} ${from.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x} ${to.y}`;
}

function getLandmarkColors(lm: MapLandmark): {
  bg: string;
  stroke: string;
  text: string;
} {
  if (lm.category === "OBJECTIVE") {
    return lm.id === "turtle-pit"
      ? { bg: "#082F49", stroke: "#22D3EE", text: "#67E8F9" }
      : { bg: "#3B173B", stroke: "#F5B83D", text: "#FDE68A" };
  }
  if (lm.category === "BUFF") {
    return lm.id.includes("purple")
      ? { bg: "#261647", stroke: "#A78BFA", text: "#DDD6FE" }
      : { bg: "#431C0F", stroke: "#FB923C", text: "#FED7AA" };
  }
  if (lm.category === "JUNGLE") {
    return { bg: "#0D3326", stroke: "#4ADE80", text: "#BBF7D0" };
  }
  if (lm.team === "BLUE") {
    return { bg: "#082F49", stroke: "#22D3EE", text: "#E0F2FE" };
  }
  return { bg: "#4C0F22", stroke: "#FB7185", text: "#FFE4E6" };
}

export function LandOfDawnSvgMap({
  activeRole,
  showAllRoles,
  phase,
  activeStepIndex,
  selectedLandmarkId,
  showLandmarks,
  onSelectStep,
  onSelectLandmark,
}: LandOfDawnSvgMapProps) {
  const activeSteps: RotationStep[] =
    !showAllRoles && activeRole ? activeRole.phases[phase].steps : [];
  const currentStep = activeSteps[activeStepIndex] ?? activeSteps[0] ?? null;

  return (
    <div className="relative overflow-hidden border border-[#F5B83D]/40 bg-[#070B16] shadow-[0_0_32px_rgba(10,14,26,0.92)]">
      {/* Peta Asli In-Game Land of Dawn (Sanctum Island) dengan priority preload LCP */}
      <Image
        src="/images/land-of-dawn-map.webp"
        alt="Peta Asli Land of Dawn Sanctum Island Mobile Legends"
        width={MAP_CANVAS_WIDTH}
        height={MAP_CANVAS_HEIGHT}
        priority
        unoptimized
        className="block h-auto w-full select-none"
      />

      <svg
        viewBox={`0 0 ${MAP_CANVAS_WIDTH} ${MAP_CANVAS_HEIGHT}`}
        className="absolute inset-0 block h-full w-full select-none"
        role="img"
        aria-label="Overlay jalur rotasi 5 role di atas Peta Land of Dawn"
      >
        <defs>
          {/* Halo bayangan agar panah & angka selalu kontras tajam di atas peta 3D */}
          <filter id="lod-shadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="3"
              floodColor="#050812"
              floodOpacity="0.92"
            />
          </filter>

          {/* Vignette lembut di tepi peta agar menyatu dengan tema Cyber-Gold Navy */}
          <radialGradient id="lod-vignette" cx="50%" cy="50%" r="65%">
            <stop offset="68%" stopColor="#070B16" stopOpacity="0" />
            <stop offset="100%" stopColor="#070B16" stopOpacity="0.52" />
          </radialGradient>

          {/* Arrowhead markers untuk tiap role */}
          {ROLE_ROTATION_GUIDES.map((role) => (
            <marker
              key={`arrow-${role.id}`}
              id={`arrow-${role.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path
                d="M 0 1 L 10 5 L 0 9 z"
                fill={role.color}
                stroke="#050812"
                strokeWidth="0.6"
              />
            </marker>
          ))}
        </defs>

        {/* Lapisan gelap tipis + vignette agar garis rotasi menyala tajam */}
        <rect
          x="0"
          y="0"
          width={MAP_CANVAS_WIDTH}
          height={MAP_CANVAS_HEIGHT}
          fill="#060A14"
          opacity="0.16"
        />
        <rect
          x="0"
          y="0"
          width={MAP_CANVAS_WIDTH}
          height={MAP_CANVAS_HEIGHT}
          fill="url(#lod-vignette)"
        />

        {/* 2. Lencana Penanda 3 Jalur Utama (mirip mode Laning resmi MLBB) */}
        {showLandmarks && (
          <g
            fontFamily="var(--font-display), sans-serif"
            fontWeight="800"
            fontSize="13"
            letterSpacing="1"
            filter="url(#lod-shadow)"
          >
            {/* Gold Lane ($) di sudut Atas-Kiri */}
            <rect
              x="166"
              y="26"
              width="124"
              height="26"
              rx="4"
              fill="#0A0E1A"
              fillOpacity="0.88"
              stroke="#4ADE80"
              strokeWidth="1.5"
            />
            <text x="228" y="43" textAnchor="middle" fill="#4ADE80">
              $ GOLD LANE
            </text>

            {/* Mid Lane di tengah */}
            <rect
              x="472"
              y="198"
              width="104"
              height="24"
              rx="4"
              fill="#0A0E1A"
              fillOpacity="0.84"
              stroke="#A78BFA"
              strokeWidth="1.4"
            />
            <text x="524" y="214" textAnchor="middle" fill="#DDD6FE">
              MID LANE
            </text>

            {/* EXP Lane (Σ) di sudut Bawah-Kanan */}
            <rect
              x="764"
              y="444"
              width="122"
              height="26"
              rx="4"
              fill="#0A0E1A"
              fillOpacity="0.88"
              stroke="#FB923C"
              strokeWidth="1.5"
            />
            <text x="825" y="461" textAnchor="middle" fill="#FB923C">
              Σ EXP LANE
            </text>
          </g>
        )}

        {/* 3. Pin Landmark Interaktif (Buff, Turtle, Lord, Litho, Crab, Base) */}
        {showLandmarks && (
          <g filter="url(#lod-shadow)">
            {LAND_OF_DAWN_LANDMARKS.map((lm) => {
              const colors = getLandmarkColors(lm);
              const isSelected = selectedLandmarkId === lm.id;
              const isBig =
                lm.category === "OBJECTIVE" || lm.category === "BASE";
              const pillW = isBig ? 64 : 56;
              const pillH = isBig ? 22 : 19;

              return (
                <g
                  key={lm.id}
                  onClick={() => onSelectLandmark(lm)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <rect
                      x={lm.point.x - pillW / 2 - 4}
                      y={lm.point.y - pillH / 2 - 4}
                      width={pillW + 8}
                      height={pillH + 8}
                      rx="6"
                      fill="none"
                      stroke="#F5B83D"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                  )}
                  <rect
                    x={lm.point.x - pillW / 2}
                    y={lm.point.y - pillH / 2}
                    width={pillW}
                    height={pillH}
                    rx="4"
                    fill={colors.bg}
                    fillOpacity="0.9"
                    stroke={isSelected ? "#F5B83D" : colors.stroke}
                    strokeWidth={isSelected ? 2 : 1.4}
                  />
                  <text
                    x={lm.point.x}
                    y={lm.point.y + 4}
                    textAnchor="middle"
                    fill={colors.text}
                    fontFamily="var(--font-display), sans-serif"
                    fontWeight="800"
                    fontSize={isBig ? "10.5" : "9.5"}
                    letterSpacing="0.5"
                  >
                    {lm.shortLabel}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {/* 4. Mode Overlay Semua 5 Role Sekaligus (Sinergi 5-Man) */}
        {showAllRoles && (
          <g filter="url(#lod-shadow)">
            {ROLE_ROTATION_GUIDES.map((role) => {
              const steps = role.phases[phase].steps;
              return (
                <g key={`all-role-${role.id}`}>
                  {steps.slice(1).map((step, idx) => {
                    const prev = steps[idx]!;
                    const d = buildSegmentPath(
                      prev.point,
                      step.point,
                      step.controlPoint,
                    );
                    return (
                      <g key={`all-seg-${role.id}-${step.stepNumber}`}>
                        <path
                          d={d}
                          fill="none"
                          stroke="#050812"
                          strokeWidth="7"
                          strokeLinecap="round"
                          opacity="0.55"
                        />
                        <path
                          d={d}
                          fill="none"
                          stroke={role.color}
                          strokeWidth="3.8"
                          strokeDasharray="9 6"
                          strokeLinecap="round"
                          opacity="0.95"
                          markerEnd={`url(#arrow-${role.id})`}
                        />
                      </g>
                    );
                  })}
                  {steps.map((step) => (
                    <g key={`all-node-${role.id}-${step.stepNumber}`}>
                      <circle
                        cx={step.point.x}
                        cy={step.point.y}
                        r="13"
                        fill="#080D1B"
                        stroke={role.color}
                        strokeWidth="2.6"
                      />
                      <text
                        x={step.point.x}
                        y={step.point.y + 4.5}
                        textAnchor="middle"
                        fill={role.color}
                        fontFamily="var(--font-display), sans-serif"
                        fontWeight="800"
                        fontSize="12.5"
                      >
                        {step.stepNumber}
                      </text>
                    </g>
                  ))}
                </g>
              );
            })}
          </g>
        )}

        {/* 5. Mode Fokus 1 Role — Jalur Animasi & Waypoint Interaktif */}
        {!showAllRoles && activeRole && (
          <g filter="url(#lod-shadow)">
            {/* Segmen Jalur Panah */}
            {activeSteps.slice(1).map((step, idx) => {
              const prev = activeSteps[idx]!;
              const d = buildSegmentPath(
                prev.point,
                step.point,
                step.controlPoint,
              );
              const isReached = idx < activeStepIndex;
              const isCurrentEdge = idx === activeStepIndex - 1;

              return (
                <g key={`seg-${step.stepNumber}`}>
                  {/* Outline hitam pekat agar garis menonjol jelas di atas tekstur peta */}
                  <path
                    d={d}
                    fill="none"
                    stroke="#050812"
                    strokeWidth={isCurrentEdge ? 10 : 7.5}
                    strokeLinecap="round"
                    opacity={isReached || isCurrentEdge ? 0.72 : 0.45}
                  />
                  {isCurrentEdge && (
                    <path
                      d={d}
                      fill="none"
                      stroke={activeRole.color}
                      strokeWidth="12"
                      strokeLinecap="round"
                      opacity="0.25"
                    />
                  )}
                  <path
                    d={d}
                    fill="none"
                    stroke={activeRole.color}
                    strokeWidth={isCurrentEdge ? 5.2 : 4}
                    strokeDasharray={
                      isCurrentEdge ? "12 7" : isReached ? "none" : "8 7"
                    }
                    strokeLinecap="round"
                    opacity={isReached || isCurrentEdge ? 1 : 0.65}
                    markerEnd={`url(#arrow-${activeRole.id})`}
                  />
                </g>
              );
            })}

            {/* Titik Langkah Bernomor */}
            {activeSteps.map((step, idx) => {
              const isCurrent = idx === activeStepIndex;
              const isPast = idx < activeStepIndex;

              return (
                <g
                  key={`node-${step.stepNumber}`}
                  onClick={() => onSelectStep(idx)}
                  className="cursor-pointer"
                >
                  {isCurrent && (
                    <>
                      <circle
                        cx={step.point.x}
                        cy={step.point.y}
                        r="30"
                        fill={activeRole.color}
                        opacity="0.22"
                      >
                        <animate
                          attributeName="r"
                          values="22;38;22"
                          dur="1.7s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.42;0.06;0.42"
                          dur="1.7s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle
                        cx={step.point.x}
                        cy={step.point.y}
                        r="25"
                        fill="none"
                        stroke="#F5B83D"
                        strokeWidth="2.6"
                      />
                    </>
                  )}

                  <circle
                    cx={step.point.x}
                    cy={step.point.y}
                    r={isCurrent ? 20 : 16.5}
                    fill={
                      isCurrent
                        ? activeRole.color
                        : isPast
                          ? "#111F3A"
                          : "#080D1B"
                    }
                    stroke={isCurrent ? "#FFFFFF" : activeRole.color}
                    strokeWidth={isCurrent ? 3 : 2.5}
                  />

                  <text
                    x={step.point.x}
                    y={step.point.y + 6}
                    textAnchor="middle"
                    fill={isCurrent ? "#0A0E1A" : activeRole.color}
                    fontFamily="var(--font-display), sans-serif"
                    fontWeight="900"
                    fontSize={isCurrent ? "17" : "14.5"}
                  >
                    {step.stepNumber}
                  </text>

                  {/* Timestamp + Label zona di bawah/atas titik aktif */}
                  {isCurrent && (
                    <g>
                      <rect
                        x={Math.min(
                          MAP_CANVAS_WIDTH - 134,
                          Math.max(12, step.point.x - 62),
                        )}
                        y={
                          step.point.y > MAP_CANVAS_HEIGHT - 64
                            ? step.point.y - 52
                            : step.point.y + 26
                        }
                        width="124"
                        height="24"
                        rx="4"
                        fill="#0A0E1A"
                        fillOpacity="0.94"
                        stroke={activeRole.color}
                        strokeWidth="1.6"
                      />
                      <text
                        x={Math.min(
                          MAP_CANVAS_WIDTH - 72,
                          Math.max(74, step.point.x),
                        )}
                        y={
                          step.point.y > MAP_CANVAS_HEIGHT - 64
                            ? step.point.y - 36
                            : step.point.y + 42
                        }
                        textAnchor="middle"
                        fill="#E6EAF5"
                        fontFamily="var(--font-display), sans-serif"
                        fontWeight="800"
                        fontSize="12"
                      >
                        {step.timeWindow} · #{step.stepNumber}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        )}
      </svg>

      {/* Sudut Informasi Singkat di Atas Peta */}
      <div className="pointer-events-none absolute top-2.5 right-2.5 border border-white/20 bg-[#0A0E1A]/90 px-3 py-1 text-[11px] text-[#E6EAF5] backdrop-blur-sm">
        {showAllRoles ? (
          <span>Mode Sinergi 5 Role · Klik Landmark untuk Detail</span>
        ) : currentStep ? (
          <span>
            Langkah <b className="text-[#F5B83D]">{currentStep.stepNumber}</b> ·{" "}
            {currentStep.zoneLabel}
          </span>
        ) : (
          <span>Land of Dawn — Sanctum Island</span>
        )}
      </div>
    </div>
  );
}
