interface TeamMember {
  name: string;
  role: string;
  portrait: string;
  bio: string;
}

export const team: readonly TeamMember[] = [
  {
    name: 'Dr. Hazem Heswani',
    role: 'Managing Director',
    portrait: '/art/hazem-heswani.webp',
    bio: 'An international business specialist with 10 years of academic research and teaching and five years of consultancy for multinational companies. He helps organisations enter new markets and develop global growth strategies, drawing on his experience in the MENA region.',
  },
  {
    name: 'Dr. Miray Haddad',
    role: 'Development Manager',
    portrait: '/art/miray-haddad.webp',
    bio: 'A certified pharmacist with over 10 years of experience in the pharmaceutical sector, specialising in product development and market growth.',
  },
];
