// src/components/AppointmentForm.js
'use client'
import { useState } from 'react';

export default function AppointmentForm() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', reason: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hi, I'd like to book an appointment.%0AName: ${form.name}%0APhone: ${form.phone}%0ADate: ${form.date}%0AReason: ${form.reason}`;
    window.open(`https://wa.me/91XXXXXXXXXX?text=${msg}`, '_blank');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto">
      <input required placeholder="Your Name" className="input-style"
        onChange={e => setForm({...form, name: e.target.value})} />
      <input required placeholder="Phone Number" className="input-style"
        onChange={e => setForm({...form, phone: e.target.value})} />
      <input required type="date" className="input-style"
        onChange={e => setForm({...form, date: e.target.value})} />
      <textarea placeholder="Reason for Visit" className="input-style"
        onChange={e => setForm({...form, reason: e.target.value})} />
      <button type="submit"
        className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition">
        Book via WhatsApp
      </button>
    </form>
  );
}
