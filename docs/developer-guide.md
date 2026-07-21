# DentalCare Pro - Developer Guide

Welcome to the Developer Guide for DentalCare Pro. This document outlines how to work with the codebase on a daily basis, how to manage translations, test the application, and interact with the database.

---

## 1. Localization Workflow

The application uses an entirely XML-based localization strategy. Every string displayed to the user must be defined in the XML localization files.

### 1.1. How to add new strings
When you need to add a new string (e.g., a new button label "Approve"), follow these steps:

1. **Update `locales/DMS.xml` (English):**
   Find the appropriate section (e.g., `<buttons>`) and add your key:
   ```xml
   <buttons>
       ...
       <approve>Approve</approve>
   </buttons>
   ```

2. **Update `locales/DMS-ar.xml` (Arabic):**
   Maintain exactly the same structure, but provide the translated text:
   ```xml
   <buttons>
       ...
       <approve>موافقة</approve>
   </buttons>
   ```

3. **Use the new key in your React Component:**
   ```tsx
   "use client";
   import { useLocale } from '../lib/LocaleContext';

   export default function MyComponent() {
       const { t } = useLocale();

       return (
           <button>{t?.buttons?.approve || 'Approve'}</button>
       );
   }
   ```
   *Note: Always provide a fallback string (like `|| 'Approve'`) in the component while the XML is loading.*

### 1.2. Key Parity Verification
We strictly enforce that `DMS.xml` and `DMS-ar.xml` have identical structures. If you add a key in English but forget the Arabic translation, the test suite will fail.
*   **Running the parity check:** `npm run test`
*   The test (`__tests__/localization.test.ts`) recursively traverses both parsed XML objects and asserts that all keys match.

---

## 2. Database Schema (Prisma)

We use Prisma ORM to interact with our MySQL database. The schema is located in `prisma/schema.prisma`.

### 2.1. Current Models
*   **Patient:** Stores patient demographic and contact information.
*   **Appointment:** Links to a `Patient` and stores scheduling and status (e.g., Scheduled, Completed, Cancelled).

### 2.2. Making Database Changes
If you need to add a field or a new table:
1. Modify `prisma/schema.prisma`. Example:
   ```prisma
   model Patient {
       // ... existing fields
       email String? @unique
   }
   ```
2. Generate the updated Prisma Client locally:
   ```bash
   npx prisma generate
   ```
3. Push the changes to the database (in development):
   ```bash
   npx prisma db push
   ```
   *(For production, you would use `npx prisma migrate dev` to create formal migration files).*

---

## 3. Testing Methodology

We implemented tests using **Jest** and **React Testing Library (RTL)**.

### 3.1. Running Tests
*   Run all tests: `npm test`
*   Run in watch mode: `npm test -- --watch`

### 3.2. Mocking Prisma
In our API route tests (e.g., `__tests__/patients.test.ts`), we mock the Prisma client.

**Why?**
Unit tests should be isolated and fast. They should test the *logic* of our Next.js Route Handlers, not the actual MySQL database state. Hitting a real database during unit tests introduces "flakiness" (tests failing due to network issues or leftover data).

**How we do it:**
We use `jest.mock('../lib/db', ...)` to intercept Prisma calls and return predefined mock objects. This verifies that our route handler correctly parses the request, interacts with the *interface* of Prisma, and returns the correct HTTP status codes.

---

## 4. API Error Handling and Empty States

When calling Next.js API routes (e.g., `/api/patients`), always handle both loading states and empty data gracefully.

*   **Loading States:** Always wrap fetch calls in `.finally(() => setLoading(false))` so the application doesn't get stuck showing indefinite skeleton loaders if the API fails or returns no data.
*   **Empty States:** If an array returns empty, rely on localization for the empty state message.
    ```tsx
    if (!loading && patients.length === 0) {
        return <div>{t?.common?.noResultsFound || 'No results found'}</div>;
    }
    ```
