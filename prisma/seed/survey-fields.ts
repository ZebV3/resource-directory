import { CardDetails, FieldType } from "@/generated/prisma/enums";

export type FieldSeed = {
    key: string;
    label: string;
    type: FieldType;
    required?: boolean;
    allowNA?: boolean;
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

const states = ['Florida', 'Texas', 'California', 'Washington', 'New York', 'Ohio', 'Utah'];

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
    {key: 'age_range', label: 'Age/Age Range of Patients', type: 'MULTI_SELECT', required: true, allowNA: true, cardDetails: 'AGE_RANGE', options: ['Children Under 5', 'Children 5+', 'Adolescents', 'Adults', 'Older Adults', 'All Ages']},
    {key: 'image', label: 'Image', type: 'IMAGE', cardDetails: 'IMAGE'}
]