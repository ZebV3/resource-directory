import { CardDetails, FieldType } from "@/generated/prisma/enums";

export type FieldSeed = {
    key: string;
    label: string;
    type: FieldType;
    required?: boolean;
    allowNA?: boolean;
    allowOther?: boolean;
    cardDetails?: CardDetails;
    options?: string[]
}

export const surveyTitle = 'Practice and Provider Information';
export const openMessage = 'The directory collects current information about practices and services.';
export const closeMessage = 'Your submission has been received and will be reviewed by our team.';

export const terms = "By submitting this survey you confirm that you are authorised to provide this information, that it is accurate and that the directory owner may review, verify, edit or exclude it.";

export const categoryNames = [
    'Urgent Care',
    'Primary Care',
    'Specialists',
    'Behavioral Health & Substance Use',
    'Aging & Senior Services',
];

const states = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
  'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana',
  'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota',
  'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee',
  'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
];

const section = (key: string, label: string): FieldSeed => ({
    key,
    label,
    type: 'SECTION_HEADING'
});

export const surveyFields: FieldSeed[] = [
    section('section_practice', 'Practice and Provider'),
    {key: 'practice_name', label: 'Practice Name', type: 'SHORT_TEXT', required: true, cardDetails: 'NAME'},
    {key: 'provider_name', label: 'Provider Name', type: 'SHORT_TEXT', required: true},
    {key: 'provider_gender', label: 'Provider Gender', type: 'RADIO', required: true, options: ['Male', 'Female']},
    {key: 'practice_category', label: 'Practice/Provider Category', type: 'MULTI_SELECT', required: true, cardDetails: 'CATEGORY', options: categoryNames},
    {key: 'specialty', label: 'Specialty', type: 'MULTI_SELECT', required: true, cardDetails: 'DESCRIPTION',
        options: [
            'Allergy and Immunology', 'Cardiology (Heart)', 'Dermatology (Skin)', 'Endocrinology (Diabetes and Hormones)', 'Gastroenterology (Digestive Health)',
            'General Surgery', 'Hematology (Blood Disorders)', 'Infectious Disease', 'Nephrology (Kidneys)', 'Neurology', 'OB/GYN (Obstetrics and Gynecology)',
            'Oncology (Cancer)', 'Ophthalmology (Eye Care)', 'Orthopedics (Bones and Joints)', 'Otolaryngology / ENT (Ear, Nose and Throat)', 'Pain Management', 'Physical Medicine and Rehabilitation', 'Pulmonology (Lungs)', 'Rheumatology',
            'Sleep Medicine', 'Sports Medicine', 'Urology',
        ]
    },
    {key: 'street_address', label: 'Street Address', type: 'SHORT_TEXT', required: true, cardDetails: 'ADDRESS'},
    {key: 'city', label: 'City', type: 'SHORT_TEXT', required: true, cardDetails: 'ADDRESS'},
    {key: 'state', label: 'State', type: 'SHORT_TEXT', required: true, cardDetails: 'ADDRESS', options: states},
    {key: 'zip_code', label: 'Zip Code', type: 'NUMBER', required: true, cardDetails: 'ADDRESS'},
    {key: 'main_phone', label: 'Main Phone', type: 'PHONE', required: true, cardDetails: 'PHONE'},
    {key: 'website', label: 'Website', type: 'URL', required: true, allowNA: true, cardDetails: 'WEBSITE'},
    {key: 'hours_start_day', label: 'Office Hours Start Day', type: 'DAY_OF_WEEK', required: true, cardDetails: 'HOURS'},
    {key: 'hours_end_day', label: 'Office Hours End Day', type: 'DAY_OF_WEEK', required: true, cardDetails: 'HOURS'},
    {key: 'hours_start_time', label: 'Office Hours Start Time', type: 'TIME', required: true, cardDetails: 'HOURS'},
    {key: 'hours_end_time', label: 'Office Hours End Time', type: 'TIME', required: true, cardDetails: 'HOURS'},
    {key: 'time_zone', label: 'Time Zone', type: 'DROPDOWN', required: true, options: ['Eastern Time (ET)', 'Central Time (CT)', 'Pacific Time (PT)']},
    {key: 'age_range', label: 'Age/Age Range of Patients', type: 'MULTI_SELECT', required: true, allowNA: true, allowOther: true, cardDetails: 'AGE_RANGE', options: ['Children Under 5', 'Children 5+', 'Adolescents', 'Adults', 'Older Adults', 'All Ages']},
    {key: 'image', label: 'Image', type: 'IMAGE', cardDetails: 'IMAGE'},

    // Section2
    section('section_appointments', 'New Patients and Appointments'),
    {key: 'accepting_new_patients', label: 'Are you currently accepting new patients?', type: 'DROPDOWN', required: true, allowOther: true, options: ['Yes', 'No', 'Unsure']},
    {key: 'new_patient_availability', label: 'What is your typical availability for a new-patient appointment?', type: 'DROPDOWN', required: true, allowOther: true, options: ['Same week', '1 to 2 weeks', '2 to 4 weeks', 'More than 1 month']},
    {key: 'same_day_appointments', label: 'Do you offer same-day appointments for established patients?', type: 'DROPDOWN', required: true, options: ['Yes', 'No', 'Sometimes']},
    {key: 'online_scheduling', label: 'Do you offer online appointment scheduling?', type: 'DROPDOWN', required: true, options: ['Yes', 'No']},
    {key: 'average_wait', label: 'Average Waiting Time', type: 'DROPDOWN', cardDetails: 'WAIT_TIME', options: ['Under 15 minutes', '15 to 30 minutes', '30 to 60 minutes', 'Over 60 minutes']},
    
    // Section 3
    section('section_insurance', 'Insurance'),
    {key: 'insurance', label: 'Which insurance plans do you accept? Select all that apply.', type: 'MULTI_SELECT', required: true, allowNA: true, allowOther: true, 
        options: [ 'Aetna', 'Blue Cross Blue Shield', 'CareFirst BlueCross BlueShield', 'Cigna', 'Humana', 'Kaiser Permanente', 'Medicare', 'Medicaid', 'UnitedHealthcare', 'TRICARE']
    },

    // Section 4
    section('section_languages', 'Languages'),
    {key: 'languages', label: 'Which languages are available to patients at your practice? Select all that apply.', type: 'MULTI_SELECT', required: true, allowNA: true, allowOther: true, options: ['English', 'Spanish', 'Korean', 'Chinese', 'French']},

    // Section 5
    section('section_services', 'Services and Capabilities'),
    {key: 'services', label: 'Which services or capabilities are available through your practice? Select all that apply.', type: 'MULTI_SELECT', required: true, allowNA: true, allowOther: true, 
        options: [
            'Women\'s Health', 'Men\'s Health', 'Chronic Disease Management', 'X-ray on site',
            'Laboratory on site','Geriatrics', 'Pediatrics', 'Adolescents', 'Medicare Annual Wellness Visits',
            'Preventive Screenings', 'Telehealth', 'Care Coordination']
    },

    // section 6
    section('section_additional', 'Additional Information'),
    {key: 'additional_info', label: 'Is there anything else about your practice, providers, or services that you would like us to know?', type: 'LONG_TEXT', required: true, allowNA: true, cardDetails: 'DESCRIPTION'},

    // Section 7
    section('section_terms', 'Terns and Conditions'),
    {key: 'terms_agreement', label: '', type: 'TERMS', required: true}
]