export type ScreeningStatus = "Pending" | "Approved" | "Declined" | "Failed IRB";

export interface HospitalPatient {
  id: number;
  first_name: string;
  last_name: string;
  mrn: number;
  dob: string;
  location: string;
  source_referral: string;
}

export interface Study {
  id: number;
  title: string;
  protocol_number: string;
  description: string;
  category: string;
  icd_codes: string[];
}

export interface Prescreening {
  id: number;
  patient: HospitalPatient;
  study: Study;
  created_at: string;
  updated_at: string;
  status: ScreeningStatus;
  notes?: string;
}

export interface Stats {
  total: number;
  screened: number;
  pending: number;
  efficiency: string;
}

export interface StudyReport {
  total: number;
  approved: number;
  declined: number;
  failed_irb: number;
}

const REMOTE_API_URL = process.env.NEXT_PUBLIC_PSS_API_URL || "";

export const isRemoteMode = Boolean(REMOTE_API_URL);

// --- In-browser fallback store for static GitHub Pages hosting ---

const initialPatients: HospitalPatient[] = [
  { id: 1, first_name: "John", last_name: "Doe", mrn: 123456, dob: "1980-01-01", location: "Main Hospital", source_referral: "ER" },
  { id: 2, first_name: "Jane", last_name: "Smith", mrn: 789012, dob: "1992-05-15", location: "Outpatient Clinic", source_referral: "Dr. House" },
  { id: 3, first_name: "Robert", last_name: "Johnson", mrn: 345678, dob: "1975-11-20", location: "Main Hospital", source_referral: "Cardiology" },
  { id: 4, first_name: "Emily", last_name: "Davis", mrn: 901234, dob: "1988-03-30", location: "North Wing", source_referral: "Oncology" },
  { id: 5, first_name: "Michael", last_name: "Brown", mrn: 567890, dob: "1960-07-12", location: "Outpatient Clinic", source_referral: "Self" },
];

const initialStudies: Study[] = [
  { id: 1, title: "Cardiovascular Health Improvement", protocol_number: "CARD-2024-001", description: "Study on new beta-blockers.", category: "Cardiology", icd_codes: ["I10", "I50"] },
  { id: 2, title: "Advanced Oncology Markers", protocol_number: "ONC-2024-002", description: "Identifying early biomarkers for lung cancer.", category: "Oncology", icd_codes: ["C34", "C34.9"] },
  { id: 3, title: "Diabetes Management Type 2", protocol_number: "META-2024-003", description: "Lifestyle intervention vs medication.", category: "Endocrinology", icd_codes: ["E11"] },
];

const initialPrescreenings: Prescreening[] = [
  {
    id: 1,
    patient: initialPatients[0],
    study: initialStudies[0],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: "Pending",
  },
];

let memPatients: HospitalPatient[] = [...initialPatients];
let memStudies: Study[] = [...initialStudies];
let memPrescreenings: Prescreening[] = [...initialPrescreenings];

export const pssClient = {
  async getStudies(): Promise<Study[]> {
    if (REMOTE_API_URL) {
      const res = await fetch(`${REMOTE_API_URL}/studies`);
      if (!res.ok) throw new Error("Failed to fetch studies");
      return res.json();
    }
    return memStudies;
  },

  async createStudy(data: Omit<Study, "id">): Promise<Study> {
    if (REMOTE_API_URL) {
      const res = await fetch(`${REMOTE_API_URL}/studies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create study");
      return res.json();
    }
    const nextId = memStudies.reduce((m, s) => Math.max(m, s.id), 0) + 1;
    const created: Study = { id: nextId, ...data };
    memStudies = [...memStudies, created];
    return created;
  },

  async searchPatients(q: string): Promise<HospitalPatient[]> {
    if (REMOTE_API_URL) {
      const res = await fetch(`${REMOTE_API_URL}/patients/search?q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error("Failed to search patients");
      return res.json();
    }
    const qLower = q.trim().toLowerCase();
    if (!qLower) return [];
    return memPatients.filter(
      (p) =>
        p.first_name.toLowerCase().includes(qLower) ||
        p.last_name.toLowerCase().includes(qLower) ||
        String(p.mrn).includes(qLower)
    );
  },

  async createPatient(data: Omit<HospitalPatient, "id">): Promise<HospitalPatient> {
    if (REMOTE_API_URL) {
      const res = await fetch(`${REMOTE_API_URL}/patients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create patient");
      return res.json();
    }
    const nextId = memPatients.reduce((m, p) => Math.max(m, p.id), 0) + 1;
    const created: HospitalPatient = { id: nextId, ...data };
    memPatients = [...memPatients, created];
    return created;
  },

  async getPrescreenings(studyId?: number): Promise<Prescreening[]> {
    if (REMOTE_API_URL) {
      const url = studyId
        ? `${REMOTE_API_URL}/prescreenings?study_id=${studyId}`
        : `${REMOTE_API_URL}/prescreenings`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch prescreenings");
      return res.json();
    }
    if (studyId !== undefined) {
      return memPrescreenings.filter((p) => p.study.id === studyId);
    }
    return [...memPrescreenings].sort((a, b) => b.id - a.id);
  },

  async createPrescreening(data: {
    patient_id: number;
    study_ids: number[];
    notes?: string;
  }): Promise<Prescreening[]> {
    if (REMOTE_API_URL) {
      const res = await fetch(`${REMOTE_API_URL}/prescreenings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create prescreening");
      return res.json();
    }
    const patient = memPatients.find((p) => p.id === data.patient_id);
    if (!patient) throw new Error("Patient not found");
    const now = new Date().toISOString();
    const created: Prescreening[] = [];
    for (const sid of data.study_ids) {
      const study = memStudies.find((s) => s.id === sid);
      if (study) {
        const nextId = memPrescreenings.reduce((m, p) => Math.max(m, p.id), 0) + 1;
        const record: Prescreening = {
          id: nextId,
          patient,
          study,
          created_at: now,
          updated_at: now,
          status: "Pending",
          notes: data.notes,
        };
        memPrescreenings = [...memPrescreenings, record];
        created.push(record);
      }
    }
    return created;
  },

  async updatePrescreeningStatus(
    id: number,
    status: ScreeningStatus
  ): Promise<Prescreening> {
    if (REMOTE_API_URL) {
      const res = await fetch(`${REMOTE_API_URL}/prescreenings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      return res.json();
    }
    let updated: Prescreening | null = null;
    memPrescreenings = memPrescreenings.map((p) => {
      if (p.id === id) {
        updated = { ...p, status, updated_at: new Date().toISOString() };
        return updated;
      }
      return p;
    });
    if (!updated) throw new Error("Prescreening not found");
    return updated;
  },

  async getStats(): Promise<Stats> {
    if (REMOTE_API_URL) {
      const res = await fetch(`${REMOTE_API_URL}/stats`);
      if (!res.ok) throw new Error("Failed to fetch stats");
      return res.json();
    }
    const total = memPrescreenings.length;
    const screened = memPrescreenings.filter((p) => p.status !== "Pending").length;
    const pending = memPrescreenings.filter((p) => p.status === "Pending").length;
    return {
      total,
      screened,
      pending,
      efficiency: total > 0 ? `${Math.round((screened / total) * 100)}%` : "0%",
    };
  },

  async getReports(): Promise<Record<string, StudyReport>> {
    if (REMOTE_API_URL) {
      const res = await fetch(`${REMOTE_API_URL}/reports`);
      if (!res.ok) throw new Error("Failed to fetch reports");
      return res.json();
    }
    const reports: Record<string, StudyReport> = {};
    for (const p of memPrescreenings) {
      const key = p.study.title;
      if (!reports[key]) {
        reports[key] = { total: 0, approved: 0, declined: 0, failed_irb: 0 };
      }
      reports[key].total += 1;
      if (p.status === "Approved") reports[key].approved += 1;
      else if (p.status === "Declined") reports[key].declined += 1;
      else if (p.status === "Failed IRB") reports[key].failed_irb += 1;
    }
    return reports;
  },
};
