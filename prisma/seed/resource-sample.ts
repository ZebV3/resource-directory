type ResourceSample = {
    name: string;
    address: string;
    latitude: number;
    longitude: number;
    categories: string[];
    answers: Record<string, string | string[]>;
}

const baseAnswer: Record<string, string | string[]> = {
  provider_gender: 'N/A, Facility or organization (not an individual provider)',
  state: 'Maryland',
  time_zone: 'Eastern Time (ET)',
  hours_start_day: 'Monday',
  hours_end_day: 'Friday',
  hours_start_time: '09:00',
  hours_end_time: '17:00',
  age_range: ['Adults', 'Older Adults'],
  accepting_new_patients: 'Yes',
  new_patient_availability: '1 to 2 weeks',
  same_day_appointments: 'Sometimes',
  online_scheduling: 'Yes',
  average_wait: '15 to 30 minutes',
  insurance: ['Aetna', 'Cigna', 'Medicare'],
  languages: ['English', 'Spanish'],
  services: ['Preventive Screenings', 'Telehealth'],
  additional_info: 'Sample listing created from fictional seed data.',
};

