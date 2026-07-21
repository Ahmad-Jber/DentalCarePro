"use client";

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { useLocale } from '../../../../../lib/LocaleContext';

interface Patient {
  firstName: string;
  lastName: string;
}

export default function NewDentalHistoryPage() {
  const { t } = useLocale();
  const router = useRouter();
  const params = useParams();
  const patientId = params?.id as string;

  const [patient, setPatient] = useState<Patient | null>(null);
  const [form, setForm] = useState({
    visitDate: '',
    title: '',
    description: '',
    treatment: '',
  });
  const [errors, setErrors] = useState<{ visitDate?: string; title?: string }>({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    if (!patientId) return;
    fetch(`/api/patients/${patientId}`)
      .then(r => r.ok ? r.json() : null)
      .then(setPatient)
      .catch(() => setPatient(null));
  }, [patientId]);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const validate = () => {
    const e: { visitDate?: string; title?: string } = {};
    if (!form.visitDate) e.visitDate = t?.dentalHistoryTable?.visitDateRequired || 'Visit date is required';
    if (!form.title.trim()) e.title = t?.dentalHistoryTable?.titleRequired || 'Title is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/patients/${patientId}/dental-history`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      showToast(t?.dentalHistoryTable?.historySaved || 'History entry saved successfully!', 'success');
      router.push(`/patients/${patientId}`);
    } catch {
      showToast(t?.patientForm?.errorOccurred || 'Something went wrong. Please try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const patientName = patient ? `${patient.firstName} ${patient.lastName}` : '...';

  return (
    <>
      {toast && (
        <div className="toast-container">
          <div className={`toast toast-${toast.type}`}>
            <span className="material-symbols-outlined" style={{ fontSize: '1.2rem', verticalAlign: 'middle', marginRight: '0.25rem' }}>
              {toast.type === 'success' ? 'check_circle' : 'error'}
            </span>
            {toast.msg}
          </div>
        </div>
      )}

      <div className="page-header">
        <div className="page-header-text">
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>dentistry</span>
            {t?.dentalHistoryTable?.addHistoryTitle || 'Add Dental History'}
          </h1>
          <p>
            {t?.dentalHistoryTable?.forPatient || 'For patient'}: <strong>{patientName}</strong>
          </p>
        </div>
        <Link href={`/patients/${patientId}`} className="btn btn-secondary">
          ← {t?.common?.back || 'Back'}
        </Link>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">

            {/* Visit Date */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-visitDate">
                {t?.dentalHistoryTable?.visitDate || 'Visit Date'} <span className="required">*</span>
              </label>
              <input
                id="field-visitDate"
                name="visitDate"
                type="date"
                value={form.visitDate}
                onChange={handleChange}
                className={`form-control${errors.visitDate ? ' error' : ''}`}
                autoFocus
              />
              {errors.visitDate && <p className="form-error">{errors.visitDate}</p>}
            </div>

            {/* Title */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-title">
                {t?.dentalHistoryTable?.entryTitle || 'Entry Title'} <span className="required">*</span>
              </label>
              <input
                id="field-title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                className={`form-control${errors.title ? ' error' : ''}`}
                placeholder={t?.dentalHistoryTable?.titlePlaceholder || 'e.g. Routine Checkup, Extraction...'}
              />
              {errors.title && <p className="form-error">{errors.title}</p>}
            </div>

            {/* Description */}
            <div className="form-group full-width">
              <label className="form-label" htmlFor="field-description">
                {t?.dentalHistoryTable?.description || 'Description / Findings'}
              </label>
              <textarea
                id="field-description"
                name="description"
                rows={3}
                value={form.description}
                onChange={handleChange}
                className="form-control"
                placeholder={t?.dentalHistoryTable?.descriptionPlaceholder || 'Observations, diagnosis, findings...'}
              />
            </div>

            {/* Treatment */}
            <div className="form-group full-width">
              <label className="form-label" htmlFor="field-treatment">
                {t?.dentalHistoryTable?.treatment || 'Treatment Performed'}
              </label>
              <textarea
                id="field-treatment"
                name="treatment"
                rows={3}
                value={form.treatment}
                onChange={handleChange}
                className="form-control"
                placeholder={t?.dentalHistoryTable?.treatmentPlaceholder || 'Procedures performed, medications prescribed...'}
              />
            </div>

          </div>

          <div className="form-actions">
            <Link href={`/patients/${patientId}`} className="btn btn-secondary">
              {t?.patientForm?.cancel || 'Cancel'}
            </Link>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
              id="submit-dental-history-form"
            >
              <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>save</span>
              {saving 
                ? `${t?.common?.saving || 'Saving'}...` 
                : (t?.dentalHistoryTable?.save || 'Save History Entry')}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
