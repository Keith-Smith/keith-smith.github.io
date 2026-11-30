import { describe, it, expect } from "vitest";
import { pssClient } from "@/lib/pss-client";

describe("PSS browser client (lib/pss-client.ts)", () => {
  it("lists seeded studies and searches seeded patients", async () => {
    const studies = await pssClient.getStudies();
    expect(studies.length).toBeGreaterThanOrEqual(3);

    const empty = await pssClient.searchPatients("");
    expect(empty).toEqual([]);

    const john = await pssClient.searchPatients("John");
    expect(john.some((p) => p.first_name === "John")).toBe(true);
  });

  it("creates and updates a prescreening and updates stats/reports", async () => {
    const created = await pssClient.createPrescreening({
      patient_id: 2,
      study_ids: [2],
      notes: "Test note",
    });
    expect(created).toHaveLength(1);
    expect(created[0].status).toBe("Pending");

    const updated = await pssClient.updatePrescreeningStatus(
      created[0].id,
      "Approved"
    );
    expect(updated.status).toBe("Approved");

    const stats = await pssClient.getStats();
    expect(stats.screened).toBeGreaterThanOrEqual(1);

    const reports = await pssClient.getReports();
    expect(reports["Advanced Oncology Markers"].approved).toBeGreaterThanOrEqual(1);
  });
});
