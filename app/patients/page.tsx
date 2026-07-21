"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale } from '../../lib/LocaleContext';
import { useFeatures } from '../../lib/FeatureContext';

interface Patient {
  id: string;
  code: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  email?: string;
  address?: string;
}

function SkeletonRow() {
  return (
    <tr>
      {[140, 100, 80, 120, 100].map((w, i) => (
        <td key={i}><div className="skeleton" style={{ height: 18, width: w }} /></td>
      ))}
    </tr>
  );
}

export default function PatientsPage() {
  const { t } = useLocale();
  const { features } = useFeatures();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const load = () => {
    setLoading(true);
    fetch('/api/patients')
      .then(r => r.ok ? r.json() : [])
      .then(data => { setPatients(Array.isArray(data) ? data : []); })
      .catch(() => { setPatients([]); })
      .finally(() => { setLoading(false); });
  };

  useEffect(() => { load(); }, []);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/patients/${deleteId}`, { method: 'DELETE' });
      if (res.ok || res.status === 204) {
        setPatients(prev => prev.filter(p => p.id !== deleteId));
        showToast(t?.actions?.patientDeleted || 'Patient deleted successfully.', 'success');
      } else {
        showToast(t?.actions?.deletePatientFailed || 'Failed to delete patient.', 'error');
      }
    } catch {
      showToast(t?.actions?.deletePatientFailed || 'Failed to delete patient.', 'error');
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
    }
  };

  const filtered = patients.filter(p =>
    `${p.firstName} ${p.lastName} ${p.phone} ${p.email ?? ''}`.toLowerCase().includes(search.toLowerCase())
  );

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

      {deleteId && (
        <div className="modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{t?.actions?.deletePatientTitle || 'Delete Patient'}</h2>
            <p>{t?.actions?.confirmDelete || 'Are you sure you want to delete this record?'}</p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setDeleteId(null)} disabled={isDeleting}>
                {t?.patientForm?.cancel || 'Cancel'}
              </button>
              <button className="btn btn-danger" onClick={confirmDelete} disabled={isDeleting} id="confirm-delete">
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

      <div className="page-header">
        <div className="page-header-text">
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>group</span>
            {t?.dashboard?.patientsList || 'Patients'}
          </h1>
          <p>{loading ? (t?.common?.loading || 'Loading...') : `${patients.length} ${t?.dashboard?.totalPatients || 'Total Patients'}`}</p>
        </div>
        {features.registration && (
          <Link href="/patients/new" className="btn btn-primary" id="add-patient-btn">
            + {t?.dashboard?.addPatient || 'Register Patient'}
          </Link>
        )}
      </div>

      <div className="card">
        <div className="search-bar">
          <div className="search-input-wrap">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              id="patient-search"
              className="search-input"
              placeholder={t?.dashboard?.searchPlaceholder || 'Search patients...'}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>{t?.tableHeaders?.name || 'Name'}</th>
                <th>{t?.tableHeaders?.dob || 'DOB'}</th>
                <th>{t?.tableHeaders?.gender || 'Gender'}</th>
                <th>{t?.tableHeaders?.phone || 'Phone'}</th>
                <th>{t?.tableHeaders?.actions || 'Actions'}</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [1, 2, 3, 4].map(i => <SkeletonRow key={i} />)
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state">
                      <div className="empty-icon">
                        <span className="material-symbols-outlined" style={{ fontSize: 'inherit' }}>search_off</span>
                      </div>
                      <p>{t?.common?.noResultsFound || 'No results found'}</p>
                      <Link href="/patients/new" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                        + {t?.dashboard?.addPatient || 'Register Patient'}
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(p => (
                  <tr key={p.id}>
                    <td><span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>{p.code}</span></td>
                    <td>
                      <div className="name-cell">
                        <span className="avatar">{p.firstName[0]}{p.lastName[0]}</span>
                        {p.firstName} {p.lastName}
                      </div>
                    </td>
                    <td>{new Date(p.dateOfBirth).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge badge-${p.gender.toLowerCase()}`}>
                        {p.gender === 'Male' ? (t?.patientForm?.male || 'Male') : (t?.patientForm?.female || 'Female')}
                      </span>
                    </td>
                    <td>{p.phone}</td>
                    <td>
                      <div className="table-actions" style={{ display: 'flex', gap: '0.25rem' }}>
                        <Link href={`/patients/${p.id}`} className="btn btn-secondary btn-sm" title={t?.actions?.view || 'View'}>
                          <span className="material-symbols-outlined" style={{ fontSize: '1.2rem' }}>visibility</span>
                        </Link>
                        <Link href={`/patients/${p.id}/dental-history/new`} className="btn btn-success btn-sm" title={t?.dentalHistoryTable?.addEntry || 'History'}>
                          <span className="material-symbols-outlined" style={{ fontSize: '1.2rem' }}>history</span>
                        </Link>
                        <Link href={`/patients/${p.id}/edit`} className="btn btn-primary btn-sm" title={t?.actions?.edit || 'Edit'}>
                          <span className="material-symbols-outlined" style={{ fontSize: '1.2rem' }}>edit</span>
                        </Link>
                        {features.deletion && (
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => setDeleteId(p.id)}
                            id={`delete-${p.id}`}
                            title={t?.actions?.delete || 'Delete'}
                          >
                            <span className="material-symbols-outlined" style={{ fontSize: '1.2rem' }}>delete</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
