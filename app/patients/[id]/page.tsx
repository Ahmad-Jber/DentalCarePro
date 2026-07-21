"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale } from '../../../lib/LocaleContext';
import { useFeatures } from '../../../lib/FeatureContext';
import { useParams } from 'next/navigation';

interface Patient {
  id: string;
  code?: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  email?: string;
  address?: string;
  notes?: string;
  createdAt: string;
}

interface DentalHistory {
  id: string;
  visitDate: string;
  title: string;
  description?: string;
  treatment?: string;
  createdAt: string;
}

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className="detail-field">
      <label>{label}</label>
      <p>{value || '—'}</p>
    </div>
  );
}

export default function PatientDetailPage() {
  const { t } = useLocale();
  const { features } = useFeatures();
  const params = useParams();
  const id = params?.id as string;

  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [histories, setHistories] = useState<DentalHistory[]>([]);
  const [histLoading, setHistLoading] = useState(true);
  const [deleteHistId, setDeleteHistId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadHistories = () => {
    if (!id) return;
    setHistLoading(true);
    fetch(`/api/patients/${id}/dental-history`)
      .then(r => r.ok ? r.json() : [])
      .then(d => setHistories(Array.isArray(d) ? d : []))
      .catch(() => setHistories([]))
      .finally(() => setHistLoading(false));
  };

  useEffect(() => {
    if (!id) return;
    fetch(`/api/patients/${id}`)
      .then(r => r.ok ? r.json() : null)
      .then(d => setPatient(d))
      .catch(() => setPatient(null))
      .finally(() => setLoading(false));
    loadHistories();
  }, [id]);

  const confirmDeleteHistory = async () => {
    if (!deleteHistId) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/dental-history/${deleteHistId}`, { method: 'DELETE' });
      if (res.ok || res.status === 204) {
        showToast(t?.dentalHistoryTable?.historyDeleted || 'History entry deleted.', 'success');
        loadHistories();
      } else {
        showToast(t?.dentalHistoryTable?.deleteFailed || 'Failed to delete entry.', 'error');
      }
    } catch {
      showToast(t?.dentalHistoryTable?.deleteFailed || 'Failed to delete entry.', 'error');
    } finally {
      setIsDeleting(false);
      setDeleteHistId(null);
    }
  };

  if (loading) {
    return (
      <div className="card" style={{ marginTop: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[200, 150, 180, 120].map((w, i) => (
            <div key={i} className="skeleton" style={{ height: 20, width: w }} />
          ))}
        </div>
      </div>
    );
  }

  if (!patient || (patient as any).error) {
    return (
      <div className="empty-state" style={{ marginTop: '4rem' }}>
        <div className="empty-icon">
          <span className="material-symbols-outlined" style={{ fontSize: 'inherit' }}>search_off</span>
        </div>
        <p>{t?.common?.noResultsFound || t?.patientDetail?.patientNotFound || 'Patient not found'}</p>
        <Link href="/patients" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          ← {t?.patientDetail?.backToPatients || 'Back to Patients'}
        </Link>
      </div>
    );
  }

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

      {/* Delete History Modal */}
      {deleteHistId && (
        <div className="modal-overlay" onClick={() => setDeleteHistId(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{t?.dentalHistoryTable?.deleteHistoryTitle || 'Delete History Entry'}</h2>
            <p>{t?.actions?.confirmDelete || 'Are you sure you want to delete this record?'}</p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setDeleteHistId(null)} disabled={isDeleting}>
                {t?.patientForm?.cancel || 'Cancel'}
              </button>
              <button className="btn btn-danger" onClick={confirmDeleteHistory} disabled={isDeleting} id="confirm-delete-history">
                {isDeleting ? (
                  <><span className="btn-spinner" /> {t?.common?.saving || 'Saving...'}</>
                ) : (
                  <><span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>delete</span>{t?.actions?.delete || 'Delete'}</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="page-header" style={{ alignItems: 'flex-start' }}>
        <div className="page-header-text" style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span className="avatar" style={{ width: 48, height: 48, fontSize: '1.1rem' }}>
              {patient.firstName[0]}{patient.lastName[0]}
            </span>
            <h1 style={{ margin: 0 }}>
              {patient.firstName} {patient.lastName}
            </h1>
            {patient.code && (
              <span style={{
                background: 'var(--primary-light)',
                color: 'var(--white)',
                padding: '0.2rem 0.6rem',
                borderRadius: '99px',
                fontSize: '0.85rem',
                fontWeight: 600,
                boxShadow: 'var(--shadow)',
                userSelect: 'all'
              }}>
                {patient.code}
              </span>
            )}
          </div>
          <p style={{ marginTop: '0.5rem' }}>{t?.patientDetail?.registeredOn || 'Registered'}: {new Date(patient.createdAt).toLocaleDateString()}</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link href="/patients" className="btn btn-secondary">← {t?.common?.back || 'Back'}</Link>
          {features.dentalHistory && (
            <Link href={`/patients/${patient.id}/dental-history/new`} className="btn btn-success" id="add-history-btn">
              <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>add</span> 
              {t?.dentalHistoryTable?.addEntry || 'Add History'}
            </Link>
          )}
          <Link href={`/patients/${patient.id}/edit`} className="btn btn-primary" id="edit-patient-btn">
            <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>edit</span>
            {t?.actions?.edit || 'Edit'}
          </Link>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        {/* Personal Info */}
        <div className="card">
          <h2 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="material-symbols-outlined">person</span>
            {t?.patientDetail?.personalInfo || 'Personal Information'}
          </h2>
          <div className="detail-grid">
            <Field label={t?.patientForm?.firstName || 'First Name'} value={patient.firstName} />
            <Field label={t?.patientForm?.lastName || 'Last Name'} value={patient.lastName} />
            <Field label={t?.patientForm?.dateOfBirth || 'Date of Birth'} value={new Date(patient.dateOfBirth).toLocaleDateString()} />
            <Field
              label={t?.patientForm?.gender || 'Gender'}
              value={patient.gender === 'Male' ? (t?.patientForm?.male || 'Male') : (t?.patientForm?.female || 'Female')}
            />
            <Field label={t?.patientForm?.phone || 'Phone'} value={patient.phone} />
            <Field label={t?.patientForm?.email || 'Email'} value={patient.email} />
            <Field label={t?.patientForm?.address || 'Address'} value={patient.address} />
          </div>
        </div>

        {/* Notes */}
        {patient.notes && (
          <div className="card">
            <h2 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="material-symbols-outlined">notes</span>
              {t?.patientDetail?.notes || 'Notes'}
            </h2>
            <p style={{ whiteSpace: 'pre-wrap', color: 'var(--text-body)', fontSize: '0.95rem' }}>
              {patient.notes}
            </p>
          </div>
        )}

        {/* Dental History Table */}
        {features.dentalHistory && (
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="material-symbols-outlined">dentistry</span>
                {t?.patientDetail?.dentalHistory || 'Dental History'}
              </h2>
              <Link href={`/patients/${patient.id}/dental-history/new`} className="btn btn-primary btn-sm" id="add-history-inline-btn">
                + {t?.dentalHistoryTable?.addEntry || 'Add Entry'}
              </Link>
            </div>

            {histLoading ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[1, 2].map(i => <div key={i} className="skeleton" style={{ height: 40 }} />)}
              </div>
            ) : histories.length === 0 ? (
              <div className="empty-state" style={{ padding: '2rem 1rem' }}>
                <div className="empty-icon">
                  <span className="material-symbols-outlined" style={{ fontSize: 'inherit' }}>dentistry</span>
                </div>
                <p>{t?.patientDetail?.noDentalHistory || 'No dental history recorded.'}</p>
                <Link href={`/patients/${patient.id}/dental-history/new`} className="btn btn-primary" style={{ marginTop: '1rem' }}>
                  + {t?.dentalHistoryTable?.addEntry || 'Add First Entry'}
                </Link>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>{t?.dentalHistoryTable?.visitDate || 'Visit Date'}</th>
                      <th>{t?.dentalHistoryTable?.entryTitle || 'Title'}</th>
                      <th>{t?.dentalHistoryTable?.description || 'Description'}</th>
                      <th>{t?.dentalHistoryTable?.treatment || 'Treatment'}</th>
                      <th>{t?.tableHeaders?.actions || 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {histories.map(h => (
                      <tr key={h.id}>
                        <td style={{ whiteSpace: 'nowrap', fontWeight: 500 }}>
                          {new Date(h.visitDate).toLocaleDateString()}
                        </td>
                        <td style={{ fontWeight: 500 }}>{h.title}</td>
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: 220 }}>
                          {h.description || '—'}
                        </td>
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: 220 }}>
                          {h.treatment || '—'}
                        </td>
                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => setDeleteHistId(h.id)}
                            id={`delete-history-${h.id}`}
                            disabled={!features.deletion}
                          >
                            <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>delete</span>
                            {t?.actions?.delete || 'Delete'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>
    </>
  );
}
