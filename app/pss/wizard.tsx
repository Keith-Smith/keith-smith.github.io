"use client";

import { useState, useEffect } from "react";
import { Search, CheckCircle, ArrowRight, Loader2, X } from "lucide-react";
import { pssClient, type HospitalPatient, type Study } from "@/lib/pss-client";

interface WizardProps {
  onComplete: () => void;
  onCancel: () => void;
}

export default function PrescreeningWizard({
  onComplete,
  onCancel,
}: WizardProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<HospitalPatient[]>([]);
  const [selectedPatient, setSelectedPatient] =
    useState<HospitalPatient | null>(null);
  const [availableStudies, setAvailableStudies] = useState<Study[]>([]);
  const [selectedStudyIds, setSelectedStudyIds] = useState<number[]>([]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    pssClient.getStudies().then(setAvailableStudies).catch(console.error);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim()) {
        pssClient
          .searchPatients(searchQuery)
          .then(setSearchResults)
          .catch(console.error);
      } else {
        setSearchResults([]);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const toggleStudy = (id: number) => {
    setSelectedStudyIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    if (!selectedPatient || selectedStudyIds.length === 0) return;
    setLoading(true);
    try {
      await pssClient.createPrescreening({
        patient_id: selectedPatient.id,
        study_ids: selectedStudyIds,
        notes: notes || undefined,
      });
      onComplete();
    } catch (error) {
      console.error("Failed to create prescreening", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-card border border-border rounded-2xl max-w-xl w-full p-6 space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-xl font-bold">New Prescreening</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Step {step} of 2:{" "}
              {step === 1 ? "Select Patient" : "Assign Clinical Studies"}
            </p>
          </div>
          <button
            onClick={onCancel}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Close wizard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 1 ? (
          <div className="space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or MRN (e.g., John, Jane, 123456)..."
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-border bg-background text-sm"
              />
            </div>

            <div className="max-h-60 overflow-y-auto space-y-2">
              {searchResults.map((patient) => {
                const isSelected = selectedPatient?.id === patient.id;
                return (
                  <button
                    key={patient.id}
                    type="button"
                    onClick={() => setSelectedPatient(patient)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors flex items-center justify-between ${
                      isSelected
                        ? "border-primary bg-primary/10"
                        : "border-border hover:bg-secondary/50"
                    }`}
                  >
                    <div>
                      <div className="font-medium text-sm">
                        {patient.first_name} {patient.last_name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        MRN {patient.mrn} • {patient.location}
                      </div>
                    </div>
                    {isSelected && (
                      <CheckCircle className="w-4 h-4 text-primary" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!selectedPatient}
                onClick={() => setStep(2)}
                className="inline-flex items-center px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground disabled:opacity-50"
              >
                Next <ArrowRight className="w-4 h-4 ml-1.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="max-h-56 overflow-y-auto space-y-2">
              {availableStudies.map((study) => {
                const checked = selectedStudyIds.includes(study.id);
                return (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => toggleStudy(study.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors flex items-center justify-between ${
                      checked
                        ? "border-primary bg-primary/10"
                        : "border-border hover:bg-secondary/50"
                    }`}
                  >
                    <div>
                      <div className="font-medium text-sm">{study.title}</div>
                      <div className="text-xs text-muted-foreground font-mono">
                        {study.protocol_number}
                      </div>
                    </div>
                    {checked && <CheckCircle className="w-4 h-4 text-primary" />}
                  </button>
                );
              })}
            </div>

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional screening notes..."
              rows={2}
              className="w-full p-3 rounded-lg border border-border bg-background text-sm"
            />

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-secondary"
              >
                Back
              </button>
              <button
                type="button"
                disabled={loading || selectedStudyIds.length === 0}
                onClick={handleSubmit}
                className="inline-flex items-center px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground disabled:opacity-50"
              >
                {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Submit Prescreening
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
