import type { RepairRequestData, RequestErrors } from "@/types";

/** Contract shared by every wizard step (presentational; state lives in RequestWizard). */
export interface StepProps {
  data: RepairRequestData;
  errors: RequestErrors;
  update: (patch: Partial<RepairRequestData>) => void;
}
