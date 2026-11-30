/**
 * Certifications. Source of truth: REDESIGN.md section 2.8.
 * Verify links and details are carried over from the old src/pages/certifications.astro.
 */

export interface Credential {
  title: string;
  issuer: string;
  date: string;
  details: string;
  verifyUrl: string;
}

export const credentials: Credential[] = [
  {
    title: 'The Complete Full-Stack Web Development Bootcamp',
    issuer: 'Dr. Angela Yu · Udemy',
    date: 'Jan 2026',
    details: '70 hours — REST API design, backend architecture, SQL & NoSQL databases',
    verifyUrl: 'https://www.udemy.com/certificate/UC-16b07d74-aa19-45d3-924c-41b9e7fae772/',
  },
  {
    title: 'Python Certification',
    issuer: 'Intellipaat',
    date: 'Apr 2025',
    details: 'Professional Python programming certification',
    verifyUrl: 'https://intellipaat.com/academy/certificate-link/?Yz0xNTQzJnU9MTY2Njk4JmV4dD0x',
  },
  {
    title: 'Mathematics for Data Science & ML Bootcamp',
    issuer: 'Krish Naik · Udemy',
    date: 'Mar 2025',
    details: 'Mathematical foundations for machine learning',
    verifyUrl: 'https://www.udemy.com/certificate/UC-d4ef6961-95f9-4912-be28-c2c0cf02974a/',
  },
  {
    title: 'Complete Data Analysis Bootcamp',
    issuer: 'Krish Naik · Udemy',
    date: 'Jan 2025',
    details: 'Comprehensive data analysis training',
    verifyUrl: 'https://www.udemy.com/certificate/UC-1590fb55-374f-406a-8285-014f7a1b1088/',
  },
];
