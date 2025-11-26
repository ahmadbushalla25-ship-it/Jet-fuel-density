export interface DensityResult {
  observedDensity: number;
  observedTemp: number;
  correctedDensity: number; // Density at 15°C
  isValid: boolean; // Within 0.775 - 0.840
  message: string;
}

export interface FuelLimit {
  min: number;
  max: number;
}

export const JET_A1_LIMITS: FuelLimit = {
  min: 0.775,
  max: 0.840
};