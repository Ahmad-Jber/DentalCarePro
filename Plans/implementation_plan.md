# Implementation Plan - Complete System-Wide Localization

Ensure every single user-facing text string in DentalCare Pro is localized via `DMS.xml` (English) and `DMS-ar.xml` (Arabic). No duplicate localization keys, no hardcoded strings, formal and reliable localized text in both languages.

## User Review Required

> [!IMPORTANT]
> All UI strings, form labels, placeholder texts, toast notifications, error validation messages, table headers, empty states, and modal dialogs will be completely migrated to XML localization keys.
> English (`locales/DMS.xml`) and Arabic (`locales/DMS-ar.xml`) will be fully aligned with 100% key parity.

## Architecture & Data Flow

```
┌──────────────────────────┐       ┌──────────────────────────┐
│  locales/DMS.xml (EN)    │       │  locales/DMS-ar.xml (AR) │
└─────────────┬────────────┘       └────────────┬─────────────┘
              │                                 │
              └───────────────┬─────────────────┘
                              ▼
                   /api/locales?lang=en|ar
                              │
                              ▼
                     LocaleContext.tsx
                              │
         ┌────────────────────┴────────────────────┐
         ▼                                         ▼
   Navigation.tsx                              All Pages / Components
   (t.common.*, t.dashboard.*)                 (t.patientForm.*, t.appointments.*)
```

## Proposed Changes

### 1. Localization XML Files (Data Tier)

#### [MODIFY] [DMS.xml](file:///c:/Users/BAHAA.ABUSHEHADEH/PatientManagement/locales/DMS.xml)
#### [MODIFY] [DMS-ar.xml](file:///c:/Users/BAHAA.ABUSHEHADEH/PatientManagement/locales/DMS-ar.xml)

Expand XML structure with complete, formal, non-duplicated keys:
- `<common>`: `appName`, `back`, `saving`, `loading`, `viewAll`, `yes`, `no`
- `<dashboard>`: `title`, `subtitle`, `addPatient`, `totalPatients`, `newThisWeek`, `newThisMonth`, `activeRecords`, `monthlyRegistrations`, `genderSplit`, `patientsList`, `searchPlaceholder`, `noPatientsFound`, `noDataYet`
- `<patientForm>`: `createTitle`, `editTitle`, `subtitle`, `firstName`, `lastName`, `dateOfBirth`, `gender`, `selectGender`, `male`, `female`, `phone`, `email`, `address`, `dentalHistory`, `notes`, `save`, `cancel`, `firstNameRequired`, `lastNameRequired`, `dateOfBirthRequired`, `genderRequired`, `phoneRequired`, `patientRegistered`, `patientUpdated`, `errorOccurred`
- `<patientDetail>`: `registeredOn`, `personalInfo`, `dentalHistory`, `noDentalHistory`, `notes`, `noNotes`, `patientNotFound`, `backToPatients`
- `<appointmentForm>`: `createTitle`, `editTitle`, `subtitle`, `patient`, `selectPatient`, `loadingPatients`, `title`, `titlePlaceholder`, `date`, `duration`, `status`, `notes`, `notesPlaceholder`, `save`, `cancel`, `patientRequired`, `titleRequired`, `dateRequired`, `appointmentScheduled`, `appointmentUpdated`, `statusScheduled`, `statusCompleted`, `statusCancelled`
- `<appointments>`: `title`, `subheading`, `searchPlaceholder`, `noAppointmentsYet`, `scheduleFirst`, `deleteAppointmentTitle`, `appointmentDeleted`, `deleteFailed`
- `<tableHeaders>`: `name`, `dob`, `gender`, `phone`, `patient`, `appointmentTitle`, `date`, `duration`, `status`, `actions`
- `<actions>`: `view`, `edit`, `delete`, `confirmDelete`, `deletePatientTitle`, `patientDeleted`

---

### 2. Components & Pages (UI Tier)

#### [MODIFY] [Navigation.tsx](file:///c:/Users/BAHAA.ABUSHEHADEH/PatientManagement/components/Navigation.tsx)
- Use `t?.common?.dashboard`, `t?.common?.patients`, `t?.common?.appointments`.

#### [MODIFY] [PatientForm.tsx](file:///c:/Users/BAHAA.ABUSHEHADEH/PatientManagement/components/PatientForm.tsx)
- Localize validation errors, toast messages, button states, placeholders, and labels.

#### [MODIFY] [AppointmentForm.tsx](file:///c:/Users/BAHAA.ABUSHEHADEH/PatientManagement/components/AppointmentForm.tsx)
- Localize validation errors, select placeholders, status options, toast messages, and labels.

#### [MODIFY] [page.tsx](file:///c:/Users/BAHAA.ABUSHEHADEH/PatientManagement/app/page.tsx)
- Localize stat card labels, chart titles, table headers, search placeholder, and empty states.

#### [MODIFY] [patients/page.tsx](file:///c:/Users/BAHAA.ABUSHEHADEH/PatientManagement/app/patients/page.tsx)
- Localize page title, subtitles, modal text, toast notifications, search placeholder, and empty states.

#### [MODIFY] [patients/[id]/page.tsx](file:///c:/Users/BAHAA.ABUSHEHADEH/PatientManagement/app/patients/[id]/page.tsx)
- Localize section titles (Personal Information, Dental History, Notes), empty notes messages, registration date label, and back buttons.

#### [MODIFY] [appointments/page.tsx](file:///c:/Users/BAHAA.ABUSHEHADEH/PatientManagement/app/appointments/page.tsx)
- Localize header title, count text, search placeholder, delete modal text, toast notifications, and empty states.

---

### 3. Tests

#### [MODIFY] [localization.test.ts](file:///c:/Users/BAHAA.ABUSHEHADEH/PatientManagement/__tests__/localization.test.ts)
- Add comprehensive validation tests asserting 100% key existence and symmetry between English (`DMS.xml`) and Arabic (`DMS-ar.xml`).

---

## Verification Plan

### Automated Tests
- `npm test`: Run Jest test suite to verify all localization key assertions pass.

### Manual Verification
- Toggle language switch between English 🌐 and Arabic العربية.
- Verify every screen (Dashboard, Patients List, Patient Create/Edit/View, Appointments List, Appointment Create/Edit) renders zero hardcoded English text when in Arabic mode.
- Verify RTL direction flips correctly.
