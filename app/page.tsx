"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { useLocale } from '../lib/LocaleContext';
import { useFeatures } from '../lib/FeatureContext';

interface Stats {
  total: number;
  newThisWeek: number;
  newThisMonth: number;
  monthlyData: { month: string; count: number }[];
  genderData: { name: string; value: number }[];
}

interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  email?: string;
}

const COLORS = ['#0096c7', '#9333ea', '#22c55e'];

function StatCard({ icon, label, value }: { icon: string; label: string; value: number }) {
  return (
    <div className="card stat-card">
      <div className="stat-icon">
        <span className="material-symbols-outlined" style={{ fontSize: 'inherit' }}>{icon}</span>
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value.toLocaleString()}</div>
    </div>
  );
}

function SkeletonRow() {
  return (
    <tr>
      {[80, 100, 80, 100, 80].map((w, i) => (
        <td key={i}>
          <div className="skeleton" style={{ height: 18, width: w }} />
        </td>
      ))}
    </tr>
  );
}

export default function Dashboard() {
  const { t } = useLocale();
  const { features } = useFeatures();
  const [stats, setStats] = useState<Stats | null>(null);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/stats').then(r => r.ok ? r.json() : null).catch(() => null),
      fetch('/api/patients').then(r => r.ok ? r.json() : []).catch(() => []),
    ]).then(([s, p]) => {
      setStats(s);
      setPatients(Array.isArray(p) ? p : []);
    }).finally(() => {
      setLoading(false);
    });
  }, []);

  const filtered = patients.filter(p =>
    `${p.firstName} ${p.lastName} ${p.phone}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-text">
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>dashboard</span>
            {t?.dashboard?.title || 'Dental Dashboard'}
          </h1>
          <p>{t?.dashboard?.subtitle || 'Overview of your dental clinic'}</p>
        </div>
        {features.registration && (
          <Link href="/patients/new" className="btn btn-primary">
            + {t?.dashboard?.addPatient || 'Register Patient'}
          </Link>
        )}
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard icon="groups" label={t?.dashboard?.totalPatients || 'Total Patients'} value={stats?.total ?? 0} />
        <StatCard icon="calendar_month" label={t?.dashboard?.newThisWeek || 'New This Week'} value={stats?.newThisWeek ?? 0} />
        <StatCard icon="trending_up" label={t?.dashboard?.newThisMonth || 'New This Month'} value={stats?.newThisMonth ?? 0} />
        <StatCard icon="dentistry" label={t?.dashboard?.activeRecords || 'Active Records'} value={stats?.total ?? 0} />
      </div>

      {/* Charts */}
      {features.analytics && (
        <div className="charts-grid">
          <div className="card">
            <h2 style={{ marginBottom: '1.25rem' }}>{t?.dashboard?.monthlyRegistrations || 'Monthly Registrations'}</h2>
            {!loading && stats ? (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={stats.monthlyData} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,150,199,0.1)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5a7fa8' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#5a7fa8' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                    cursor={{ fill: 'rgba(0,150,199,0.08)' }}
                  />
                  <Bar dataKey="count" fill="url(#barGrad)" radius={[6, 6, 0, 0]} name="Patients" />
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0096c7" />
                      <stop offset="100%" stopColor="#48cae4" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            ) : loading ? (
              <div className="skeleton" style={{ height: 220 }} />
            ) : (
              <div className="empty-state" style={{ padding: '3rem 1rem' }}>
                <div className="empty-icon">
                  <span className="material-symbols-outlined" style={{ fontSize: 'inherit' }}>bar_chart</span>
                </div>
                <p>{t?.common?.noResultsFound || 'No results found'}</p>
              </div>
            )}
          </div>

          <div className="card">
            <h2 style={{ marginBottom: '1.25rem' }}>{t?.dashboard?.genderSplit || 'Gender Split'}</h2>
            {!loading && stats?.genderData?.length ? (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={stats.genderData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}>
                    {stats.genderData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : loading ? (
              <div className="skeleton" style={{ height: 220 }} />
            ) : (
              <div className="empty-state" style={{ padding: '3rem 1rem' }}>
                <div className="empty-icon">
                  <span className="material-symbols-outlined" style={{ fontSize: 'inherit' }}>pie_chart</span>
                </div>
                <p>{t?.common?.noResultsFound || 'No results found'}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Patient List */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', gap: '1rem', flexWrap: 'wrap' }}>
          <h2>{t?.dashboard?.patientsList || 'Patients List'}</h2>
          <Link href="/patients" className="btn btn-secondary btn-sm">{t?.common?.viewAll || 'View All'} →</Link>
        </div>

        <div className="search-bar">
          <div className="search-input-wrap">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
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
                [1,2,3].map(i => <SkeletonRow key={i} />)
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state">
                      <div className="empty-icon">
                        <span className="material-symbols-outlined" style={{ fontSize: 'inherit' }}>search_off</span>
                      </div>
                      <p>{t?.common?.noResultsFound || 'No results found'}</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.slice(0, 8).map(p => (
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
                        <Link href={`/patients/${p.id}/edit`} className="btn btn-primary btn-sm" title={t?.actions?.edit || 'Edit'}>
                          <span className="material-symbols-outlined" style={{ fontSize: '1.2rem' }}>edit</span>
                        </Link>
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
