import { CardDetails } from "@/generated/prisma/enums";

export type FieldSeed = {
    key: string;
    label: string;
    type: string;
    required?: boolean;
    cardDetails?: CardDetails;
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
    { key: "provider_name", label: "Provider Name", type: "SHORT_TEXT", required: true },
]