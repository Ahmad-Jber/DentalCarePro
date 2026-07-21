"use client";

import { useParams } from 'next/navigation';
import AppointmentForm from '../../../../components/AppointmentForm';

export default function EditAppointmentPage() {
  const params = useParams();
  const id = params?.id as string;
  return <AppointmentForm appointmentId={id} />;
}
