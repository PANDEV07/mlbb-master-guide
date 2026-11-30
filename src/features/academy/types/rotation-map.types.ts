import type { RankedModeId } from "./academy.types";

export type RotationRoleId =
  | "JUNGLER"
  | "ROAMER"
  | "MID_LANER"
  | "EXP_LANER"
  | "GOLD_LANER";

export type RotationPhaseId = "EARLY" | "MID" | "LATE";

export interface MapPoint {
  /** Koordinat dalam kanvas peta persegi 0..600 */
  x: number;
  y: number;
}

export interface MapLandmark {
  id: string;
  label: string;
  shortLabel: string;
  category: "BASE" | "OBJECTIVE" | "BUFF" | "JUNGLE" | "LANE";
  team?: "BLUE" | "RED" | "NEUTRAL";
  point: MapPoint;
  spawnNote: string;
  description: string;
}

export interface RotationStep {
  stepNumber: number;
  timeWindow: string;
  title: string;
  zoneLabel: string;
  point: MapPoint;
  /** Titik kontrol kurva opsional dari langkah sebelumnya agar jalur mengikuti jalan/sungai */
  controlPoint?: MapPoint;
  objective: string;
  execution: string;
  avoidMistake: string;
  rankedModeNote: Record<RankedModeId, string>;
}

export interface RolePhaseRotation {
  phase: RotationPhaseId;
  phaseTitle: string;
  timeRange: string;
  macroGoal: string;
  steps: RotationStep[];
}

export interface RoleRotationGuide {
  id: RotationRoleId;
  label: string;
  shortLabel: string;
  laneLabel: string;
  color: string;
  accentBg: string;
  coreIdentity: string;
  keyResponsibility: string;
  phases: Record<RotationPhaseId, RolePhaseRotation>;
}
