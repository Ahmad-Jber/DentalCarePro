"use client";

import PatientForm from '../../../../components/PatientForm';
import { useParams } from 'next/navigation';

export default function EditPatientPage() {
  const params = useParams();
  const id = params?.id as string;
  return <PatientForm patientId={id} />;
}
