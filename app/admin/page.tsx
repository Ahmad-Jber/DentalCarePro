"use client";

import React, { useState } from 'react';
import { useFeatures } from '@/lib/FeatureContext';
import { useLocale } from '@/lib/LocaleContext';

export default function AdminDashboard() {
  const { features, setFeatures, refreshFeatures } = useFeatures();
  const { t } = useLocale();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleToggle = (key: keyof typeof features) => {
    setFeatures(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const saveSettings = async () => {
    setSaving(true);
    setMessage('');
    try {
      const res = await fetch('/api/features', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(features)
      });
      if (res.ok) {
        setMessage('Settings saved successfully!');
        await refreshFeatures();
      } else {
        setMessage('Failed to save settings.');
      }
    } catch (error) {
      setMessage('Error saving settings.');
    } finally {
      setSaving(false);
    }
  };

  const featureLabels: Record<keyof typeof features, { title: string; desc: string }> = {
    appointments: { title: 'Appointments System', desc: 'Enable scheduling and managing appointments.' },
    dentalHistory: { title: 'Dental History', desc: 'Enable tracking dental records for patients.' },
    registration: { title: 'Patient Registration', desc: 'Allow adding new patients to the system.' },
    deletion: { title: 'Delete Actions', desc: 'Allow deleting patients, appointments, and records.' },
    analytics: { title: 'Dashboard Analytics', desc: 'Show charts and statistics on the home page.' },
    multilang: { title: 'Multi-Language Support', desc: 'Show language toggle in the header.' },
  };

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <div className="page-header">
        <div className="page-header-text">
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>admin_panel_settings</span>
            System Administration
          </h1>
          <p>Toggle core features of the platform on or off.</p>
        </div>
      </div>

      <div className="card">
        {message && (
          <div style={{ marginBottom: '1rem', padding: '1rem', borderRadius: '8px', background: message.includes('success') ? 'var(--success-light)' : 'var(--danger-light)', color: message.includes('success') ? 'var(--success-dark)' : 'var(--danger-dark)' }}>
            {message}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {(Object.keys(featureLabels) as Array<keyof typeof features>).map(key => (
            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-main)' }}>{featureLabels[key].title}</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>{featureLabels[key].desc}</p>
              </div>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={features[key]} 
                  onChange={() => handleToggle(key)}
                />
                <span className="slider round"></span>
              </label>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn btn-primary" onClick={saveSettings} disabled={saving} style={{ padding: '0.75rem 2rem' }}>
            <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>save</span>
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .switch {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 28px;
        }
        .switch input { 
          opacity: 0;
          width: 0;
          height: 0;
        }
        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          transition: .4s;
        }
        .slider:before {
          position: absolute;
          content: "";
          height: 20px;
          width: 20px;
          left: 4px;
          bottom: 4px;
          background-color: white;
          transition: .4s;
        }
        input:checked + .slider {
          background-color: var(--primary);
        }
        input:focus + .slider {
          box-shadow: 0 0 1px var(--primary);
        }
        input:checked + .slider:before {
          transform: translateX(22px);
        }
        .slider.round {
          border-radius: 34px;
        }
        .slider.round:before {
          border-radius: 50%;
        }
      `}} />
    </div>
  );
}
