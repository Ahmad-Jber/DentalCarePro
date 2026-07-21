"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLocale } from '../lib/LocaleContext';

interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
}

interface FormData {
  patientId: string;
  title: string;
  date: string;
  duration: string;
  status: string;
  notes: string;
}

interface FormErrors {
  patientId?: string;
  title?: string;
  date?: string;
}

const INITIAL: FormData = {
  patientId: '', title: '', date: '', duration: '30', status: 'Scheduled', notes: '',
};

export default function AppointmentForm({ appointmentId }: { appointmentId?: string }) {
  const { t } = useLocale();
  const router = useRouter();
  const isEdit = !!appointmentId;

  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [patients, setPatients] = useState<Patient[]>([]);
  const [saving, setSaving] = useState(false);
  const [loadingPatients, setLoadingPatients] = useState(true);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Load patients list on initial edit or when dropdown is opened/searched
  useEffect(() => {
    if (!dropdownOpen && !isEdit) return; // only fetch on mount if editing to get the patient name
    setLoadingPatients(true);
    fetch(`/api/patients?search=${encodeURIComponent(debouncedSearch)}`)
      .then(r => r.ok ? r.json() : [])
      .then(data => setPatients(Array.isArray(data) ? data : []))
      .catch(() => setPatients([]))
      .finally(() => setLoadingPatients(false));
  }, [debouncedSearch, dropdownOpen, isEdit]);

  // Load appointment for edit mode
  useEffect(() => {
    if (!appointmentId) return;
    fetch(`/api/appointments/${appointmentId}`)
      .then(r => r.ok ? r.json() : null)
      .then(a => {
        if (!a) return;
        setForm({
          patientId: a.patientId ?? '',
          title: a.title ?? '',
          date: a.date ? new Date(a.date).toISOString().slice(0, 16) : '',
          duration: String(a.duration ?? 30),
          status: a.status ?? 'Scheduled',
          notes: a.notes ?? '',
        });
      })
      .catch(() => {});
  }, [appointmentId]);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.patientId)   e.patientId = t?.appointmentForm?.patientRequired || 'Please select a patient';
    if (!form.title.trim()) e.title    = t?.appointmentForm?.titleRequired || 'Appointment title is required';
    if (!form.date)         e.date     = t?.appointmentForm?.dateRequired || 'Date and time is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);

    try {
      const url    = isEdit ? `/api/appointments/${appointmentId}` : '/api/appointments';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error();
      showToast(
        isEdit
          ? (t?.appointmentForm?.appointmentUpdated || 'Appointment updated successfully!')
          : (t?.appointmentForm?.appointmentScheduled || 'Appointment scheduled successfully!'),
        'success'
      );
      router.push('/appointments');
    } catch {
      showToast(t?.patientForm?.errorOccurred || 'Something went wrong. Please try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const statusOptions = [
    { value: 'Scheduled', label: t?.appointmentForm?.statusScheduled || 'Scheduled' },
    { value: 'Completed', label: t?.appointmentForm?.statusCompleted || 'Completed' },
    { value: 'Cancelled', label: t?.appointmentForm?.statusCancelled || 'Cancelled' },
  ];

  return (
    <>
      {/* Toast */}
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
            <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>calendar_month</span>
            {isEdit
              ? (t?.appointmentForm?.editTitle || 'Edit Appointment')
              : (t?.appointmentForm?.createTitle || 'Schedule New Appointment')}
          </h1>
          <p>{t?.appointmentForm?.subtitle || 'Fill in all the required fields below'}</p>
        </div>
        <Link href="/appointments" className="btn btn-secondary">← {t?.common?.back || 'Back'}</Link>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">

            {/* Patient */}
            <div className="form-group full-width">
              <label className="form-label">
                {t?.appointmentForm?.patient || 'Patient'} <span className="required">*</span>
              </label>
              
              <div style={{ position: 'relative' }}>
                <div 
                  className={`form-control${errors.patientId ? ' error' : ''}`}
                  onClick={() => setDropdownOpen(true)}
                  style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', minHeight: '42px' }}
                >
                  {form.patientId ? (
                    patients.find(p => p.id === form.patientId) 
                      ? (() => {
                          const p = patients.find(p => p.id === form.patientId);
                          return `${p?.firstName} ${p?.lastName} — ${p?.phone}`;
                        })()
                      : (t?.appointmentForm?.loadingPatients || 'Loading patients...')
                  ) : (
                    <span style={{ opacity: 0.6 }}>{t?.appointmentForm?.selectPatient || 'Select a patient...'}</span>
                  )}
                </div>

                {dropdownOpen && (
                  <>
                    <div 
                      style={{ position: 'fixed', inset: 0, zIndex: 9 }} 
                      onClick={() => setDropdownOpen(false)} 
                    />
                    <div 
                      className="custom-dropdown-menu"
                      style={{ 
                        position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 10, 
                        background: 'var(--white)', border: '1px solid var(--surface-border)', 
                        borderRadius: '8px', marginTop: '4px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        maxHeight: '250px', overflowY: 'auto'
                      }}
                    >
                      <div style={{ padding: '0.5rem', borderBottom: '1px solid var(--surface-border)', position: 'sticky', top: 0, background: 'var(--white)' }}>
                        <input 
                          type="text" 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search patient..."
                          className="form-control"
                          autoFocus
                        />
                      </div>
                      <div style={{ padding: '0.5rem' }}>
                        {loadingPatients ? (
                          <div style={{ padding: '0.5rem', opacity: 0.7 }}>{t?.appointmentForm?.loadingPatients || 'Loading patients...'}</div>
                        ) : patients.length === 0 ? (
                          <div style={{ padding: '0.5rem', opacity: 0.7 }}>{t?.common?.noResultsFound || 'No results found'}</div>
                        ) : (
                          patients.map(p => (
                            <div 
                              key={p.id} 
                              onClick={() => { setForm({ ...form, patientId: p.id }); setDropdownOpen(false); }}
                              style={{ 
                                padding: '0.5rem', cursor: 'pointer', borderRadius: '4px',
                                background: form.patientId === p.id ? 'var(--primary-light)' : 'transparent',
                                color: form.patientId === p.id ? 'var(--white)' : 'inherit'
                              }}
                              onMouseEnter={(e) => {
                                if (form.patientId !== p.id) e.currentTarget.style.background = 'var(--bg-hover)';
                              }}
                              onMouseLeave={(e) => {
                                if (form.patientId !== p.id) e.currentTarget.style.background = 'transparent';
                              }}
                            >
                              <span style={{ fontWeight: 600, color: 'var(--primary-dark)', fontSize: '0.85em', marginRight: '0.5rem', background: 'var(--bg2)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                              {p.code}
                            </span>
                            {p.firstName} {p.lastName} — {p.phone}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
              {errors.patientId && <p className="form-error">{errors.patientId}</p>}
            </div>

            {/* Title */}
            <div className="form-group full-width">
              <label className="form-label" htmlFor="field-title">
                {t?.appointmentForm?.title || 'Appointment Title'} <span className="required">*</span>
              </label>
              <input
                id="field-title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                className={`form-control${errors.title ? ' error' : ''}`}
                placeholder={t?.appointmentForm?.titlePlaceholder || 'e.g. Routine Checkup, Teeth Cleaning...'}
                autoFocus
              />
              {errors.title && <p className="form-error">{errors.title}</p>}
            </div>

            {/* Date & Time */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-date">
                {t?.appointmentForm?.date || 'Date & Time'} <span className="required">*</span>
              </label>
              <input
                id="field-date"
                name="date"
                type="datetime-local"
                value={form.date}
                onChange={handleChange}
                className={`form-control${errors.date ? ' error' : ''}`}
              />
              {errors.date && <p className="form-error">{errors.date}</p>}
            </div>

            {/* Duration */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-duration">
                {t?.appointmentForm?.duration || 'Duration (minutes)'}
              </label>
              <input
                id="field-duration"
                name="duration"
                type="number"
                min="5"
                max="240"
                step="5"
                value={form.duration}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            {/* Status */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-status">
                {t?.appointmentForm?.status || 'Status'}
              </label>
              <select
                id="field-status"
                name="status"
                value={form.status}
                onChange={handleChange}
                className="form-control"
              >
                {statusOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* Notes */}
            <div className="form-group full-width">
              <label className="form-label" htmlFor="field-notes">
                {t?.appointmentForm?.notes || 'Notes'}
              </label>
              <textarea
                id="field-notes"
                name="notes"
                rows={3}
                value={form.notes}
                onChange={handleChange}
                className="form-control"
                placeholder={t?.appointmentForm?.notesPlaceholder || 'Any additional notes...'}
              />
            </div>

          </div>

          <div className="form-actions">
            <Link href="/appointments" className="btn btn-secondary">
              {t?.appointmentForm?.cancel || 'Cancel'}
            </Link>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>save</span>
              {saving 
                ? `${t?.common?.saving || 'Saving'}...` 
                : (t?.appointmentForm?.save || 'Save Appointment')}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
