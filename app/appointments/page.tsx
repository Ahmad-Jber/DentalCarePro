"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocale } from '../../lib/LocaleContext';

interface Appointment {
  id: string;
  title: string;
  date: string;
  duration: number;
  status: string;
  notes?: string;
  patient: { id: string; firstName: string; lastName: string; phone: string };
}

const STATUS_STYLES: Record<string, string> = {
  Scheduled: 'badge-scheduled',
  Completed: 'badge-completed',
  Cancelled: 'badge-cancelled',
};

function SkeletonRow() {
  return (
    <tr>
      {[140, 120, 100, 80, 80, 100].map((w, i) => (
        <td key={i}><div className="skeleton" style={{ height: 18, width: w }} /></td>
      ))}
    </tr>
  );
}

export default function AppointmentsPage() {
  const { t } = useLocale();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const load = () => {
    setLoading(true);
    fetch('/api/appointments')
      .then(r => r.ok ? r.json() : [])
      .then(data => { setAppointments(Array.isArray(data) ? data : []); })
      .catch(() => { setAppointments([]); })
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
      const res = await fetch(`/api/appointments/${deleteId}`, { method: 'DELETE' });
      if (res.ok || res.status === 204) {
        showToast(t?.appointments?.appointmentDeleted || 'Appointment deleted.', 'success');
        load();
      } else {
        showToast(t?.appointments?.deleteFailed || 'Failed to delete appointment.', 'error');
      }
    } catch {
      showToast(t?.appointments?.deleteFailed || 'Failed to delete appointment.', 'error');
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
    }
  };

  const filtered = appointments.filter(a =>
    `${a.title} ${a.patient?.firstName} ${a.patient?.lastName} ${a.status}`
      .toLowerCase().includes(search.toLowerCase())
  );

  const formatStatus = (status: string) => {
    if (status === 'Scheduled') return t?.appointmentForm?.statusScheduled || 'Scheduled';
    if (status === 'Completed') return t?.appointmentForm?.statusCompleted || 'Completed';
    if (status === 'Cancelled') return t?.appointmentForm?.statusCancelled || 'Cancelled';
    return status;
  };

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

      {/* Delete Modal */}
      {deleteId && (
        <div className="modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{t?.appointments?.deleteAppointmentTitle || 'Delete Appointment'}</h2>
            <p>{t?.actions?.confirmDelete || 'Are you sure you want to delete this record?'}</p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setDeleteId(null)} disabled={isDeleting}>
                {t?.appointmentForm?.cancel || 'Cancel'}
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

      {/* Header */}
      <div className="page-header">
        <div className="page-header-text">
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>event</span>
            {t?.appointments?.title || 'Appointments'}
          </h1>
          <p>{loading ? (t?.common?.loading || 'Loading...') : `${appointments.length} ${appointments.length === 1 ? (t?.appointments?.countLabel || 'appointment') : (t?.appointments?.countPlural || 'appointments')}`}</p>
        </div>
        <Link href="/appointments/new" className="btn btn-primary" id="add-appointment-btn">
          + {t?.appointmentForm?.createTitle || 'New Appointment'}
        </Link>
      </div>

      {/* Table */}
      <div className="card">
        <div className="search-bar">
          <div className="search-input-wrap">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              id="appointment-search"
              className="search-input"
              placeholder={t?.appointments?.searchPlaceholder || 'Search by patient, title or status...'}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t?.tableHeaders?.patient || 'Patient'}</th>
                <th>{t?.tableHeaders?.appointmentTitle || 'Title'}</th>
                <th>{t?.tableHeaders?.date || 'Date & Time'}</th>
                <th>{t?.tableHeaders?.duration || 'Duration'}</th>
                <th>{t?.tableHeaders?.status || 'Status'}</th>
                <th>{t?.tableHeaders?.actions || 'Actions'}</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [1, 2, 3].map(i => <SkeletonRow key={i} />)
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state">
                      <div className="empty-icon">
                        <span className="material-symbols-outlined" style={{ fontSize: 'inherit' }}>search_off</span>
                      </div>
                      <p>{t?.common?.noResultsFound || 'No results found'}</p>
                      <Link href="/appointments/new" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                        + {t?.appointments?.scheduleFirst || 'Schedule First Appointment'}
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(a => (
                  <tr key={a.id}>
                    <td>
                      <div className="name-cell">
                        <Link href={`/patients/${a.patient?.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                          <span className="avatar">
                            {a.patient?.firstName?.[0]}{a.patient?.lastName?.[0]}
                          </span>
                        </Link>
                        <div>
                          <div style={{ fontWeight: 500 }}>
                            {a.patient?.firstName} {a.patient?.lastName}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {a.patient?.phone}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontWeight: 500 }}>{a.title}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {new Date(a.date).toLocaleString([], {
                        year: 'numeric', month: 'short', day: 'numeric',
                        hour: '2-digit', minute: '2-digit',
                      })}
                    </td>
                    <td>{a.duration} min</td>
                    <td>
                      <span className={`badge ${STATUS_STYLES[a.status] ?? 'badge-other'}`}>
                        {formatStatus(a.status)}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <Link href={`/appointments/${a.id}/edit`} className="btn btn-primary btn-sm" id={`edit-appt-${a.id}`}>
                          {t?.actions?.edit || 'Edit'}
                        </Link>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => setDeleteId(a.id)}
                          id={`delete-appt-${a.id}`}
                        >
                          {t?.actions?.delete || 'Delete'}
                        </button>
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
