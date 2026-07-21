"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLocale } from '../lib/LocaleContext';

interface FormData {
  code: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  gender?: string;
  phone?: string;
}

const INITIAL: FormData = {
  code: '', firstName: '', lastName: '', dateOfBirth: '', gender: '',
  phone: '', email: '', address: '', notes: '',
};

export default function PatientForm({ patientId }: { patientId?: string }) {
  const { t } = useLocale();
  const router = useRouter();
  const isEdit = !!patientId;

  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  // Load patient for edit
  useEffect(() => {
    if (!patientId) return;
    fetch(`/api/patients/${patientId}`)
      .then(r => r.json())
      .then(p => setForm({
        code: p.code ?? '',
        firstName: p.firstName ?? '',
        lastName: p.lastName ?? '',
        dateOfBirth: p.dateOfBirth ? p.dateOfBirth.split('T')[0] : '',
        gender: p.gender ?? '',
        phone: p.phone ?? '',
        email: p.email ?? '',
        address: p.address ?? '',
        notes: p.notes ?? '',
      }));
  }, [patientId]);

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.firstName.trim()) e.firstName = t?.patientForm?.firstNameRequired || 'First name is required';
    if (!form.lastName.trim())  e.lastName  = t?.patientForm?.lastNameRequired || 'Last name is required';
    if (!form.dateOfBirth)       e.dateOfBirth = t?.patientForm?.dateOfBirthRequired || 'Date of birth is required';
    if (!form.gender)            e.gender = t?.patientForm?.genderRequired || 'Gender is required';
    if (!form.phone.trim())      e.phone = t?.patientForm?.phoneRequired || 'Phone number is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
      const url    = isEdit ? `/api/patients/${patientId}` : '/api/patients';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error();
      const saved = await res.json();
      showToast(
        isEdit
          ? (t?.patientForm?.patientUpdated || 'Patient updated!')
          : (t?.patientForm?.patientRegistered || 'Patient registered!'),
        'success'
      );
      router.push(`/patients/${saved.id}`);
    } catch {
      showToast(t?.patientForm?.errorOccurred || 'Something went wrong. Please try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const f = (key: keyof FormData, required = false) => ({
    id: `field-${key}`, name: key, value: form[key],
    onChange: handleChange,
    className: `form-control${errors[key as keyof FormErrors] ? ' error' : ''}`,
    required,
    'aria-required': required,
    'aria-describedby': errors[key as keyof FormErrors] ? `${key}-err` : undefined,
  });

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
          <h1>{isEdit ? (t?.patientForm?.editTitle || 'Edit Patient') : (t?.patientForm?.createTitle || 'Register New Dental Patient')}</h1>
          <p>{t?.patientForm?.subtitle || 'Fill in all the required fields below'}</p>
        </div>
        <Link href="/patients" className="btn btn-secondary">← {t?.common?.back || 'Back'}</Link>
      </div>

      <div className="card" style={{ position: 'relative' }}>
        {isEdit && form.code && (
          <div style={{
            position: 'absolute',
            top: '1.25rem',
            insetInlineEnd: '1.25rem',
            background: 'var(--primary-light)',
            color: 'var(--white)',
            padding: '0.25rem 0.75rem',
            borderRadius: '99px',
            fontSize: '0.85rem',
            fontWeight: 600,
            boxShadow: 'var(--shadow)',
            userSelect: 'all'
          }}>
            {form.code}
          </div>
        )}
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">

            {/* First Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-firstName">
                {t?.patientForm?.firstName || 'First Name'} <span className="required">*</span>
              </label>
              <input type="text" {...f('firstName', true)} autoFocus />
              {errors.firstName && <p className="form-error" id="firstName-err">{errors.firstName}</p>}
            </div>

            {/* Last Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-lastName">
                {t?.patientForm?.lastName || 'Last Name'} <span className="required">*</span>
              </label>
              <input type="text" {...f('lastName', true)} />
              {errors.lastName && <p className="form-error" id="lastName-err">{errors.lastName}</p>}
            </div>

            {/* Date of Birth */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-dateOfBirth">
                {t?.patientForm?.dateOfBirth || 'Date of Birth'} <span className="required">*</span>
              </label>
              <input type="date" {...f('dateOfBirth', true)} />
              {errors.dateOfBirth && <p className="form-error" id="dateOfBirth-err">{errors.dateOfBirth}</p>}
            </div>

            {/* Gender */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-gender">
                {t?.patientForm?.gender || 'Gender'} <span className="required">*</span>
              </label>
              <select {...f('gender', true)}>
                <option value="" disabled hidden>{t?.patientForm?.selectGender || 'Select gender...'}</option>
                <option value="Male">{t?.patientForm?.male || 'Male'}</option>
                <option value="Female">{t?.patientForm?.female || 'Female'}</option>
              </select>
              {errors.gender && <p className="form-error" id="gender-err">{errors.gender}</p>}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-phone">
                {t?.patientForm?.phone || 'Phone'} <span className="required">*</span>
              </label>
              <input type="tel" {...f('phone', true)} />
              {errors.phone && <p className="form-error" id="phone-err">{errors.phone}</p>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label" htmlFor="field-email">
                {t?.patientForm?.email || 'Email Address'}
              </label>
              <input type="email" {...f('email')} />
            </div>

            {/* Address */}
            <div className="form-group full-width">
              <label className="form-label" htmlFor="field-address">
                {t?.patientForm?.address || 'Address'}
              </label>
              <input type="text" {...f('address')} />
            </div>

            {/* Notes */}
            <div className="form-group full-width">
              <label className="form-label" htmlFor="field-notes">
                {t?.patientForm?.notes || 'Notes'}
              </label>
              <textarea rows={3} {...f('notes')} />
            </div>

          </div>

          <div className="form-actions">
            <Link href="/patients" className="btn btn-secondary">
              {t?.patientForm?.cancel || 'Cancel'}
            </Link>
            <button type="submit" className="btn btn-primary" disabled={saving} id="submit-patient-form">
              <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '0.25rem' }}>save</span>
              {saving 
                ? `${t?.common?.saving || 'Saving'}...` 
                : (t?.patientForm?.save || 'Save Patient')}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
