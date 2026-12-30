/** Types of property.mjs, which stays exactly as supplied with the approved document. */
export type Tristate = boolean | null | undefined;
export type Mode = "normal" | "vehicle";
export const bases: [base: string, label: string, min: number, max: number][];
export const checks: string[];
export const questions: [key: string, text: string][];
export function calculate(input?: { base?: string; mode?: string; answers?: Tristate[] }): {
  status: "manual" | "interval";
  message: string;
  min?: number;
  max?: number;
  fine?: boolean;
};
export function guide(answers?: Record<string, Tristate>): {
  status: "manual" | "alternative" | "indicators" | "basic";
  message: string;
  slug?: string;
  label?: string;
};
