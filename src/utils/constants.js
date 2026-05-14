export const genders = {
  options: [
    {label: 'Male', value: 'male'},
    {label: 'Female', value: 'female'},
  ],
  valueGetter: option => option.value,
  textGetter: option => option.label,
};

export const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const SMS_TYPES_ENUM = {
  APPOINTMENT_CREATION: 'appointmentCreate',
  APPOINTMENT_REMINDER: 'appointmentReminder',
  APPOINTMENT_CANCELLATION: 'appointmentCancel',
  APPOINTMENT_RESCHEDULED: 'appointmentReschedule',
  INVOICE: 'invoice',
  PRESCRIPTION: 'prescription',
};
