export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: string;
  createdAt: string;
}

export const sampleLeads: Lead[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234-567-8900',
    company: 'Acme Corp',
    status: 'New',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '+1 234-567-8901',
    company: 'Tech Solutions Inc',
    status: 'Contacted',
    createdAt: '2024-01-16',
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    phone: '+1 234-567-8902',
    company: 'Digital Ventures',
    status: 'Qualified',
    createdAt: '2024-01-17',
  },
  {
    id: '4',
    name: 'Alice Williams',
    email: 'alice.williams@example.com',
    phone: '+1 234-567-8903',
    company: 'Innovation Labs',
    status: 'New',
    createdAt: '2024-01-18',
  },
  {
    id: '5',
    name: 'Charlie Brown',
    email: 'charlie.brown@example.com',
    phone: '+1 234-567-8904',
    company: 'Startup Hub',
    status: 'Contacted',
    createdAt: '2024-01-19',
  },
  {
    id: '6',
    name: 'Diana Prince',
    email: 'diana.prince@example.com',
    phone: '+1 234-567-8905',
    company: 'Global Enterprises',
    status: 'Qualified',
    createdAt: '2024-01-20',
  },
  {
    id: '7',
    name: 'Edward Norton',
    email: 'edward.norton@example.com',
    phone: '+1 234-567-8906',
    company: 'Future Systems',
    status: 'New',
    createdAt: '2024-01-21',
  },
  {
    id: '8',
    name: 'Fiona Green',
    email: 'fiona.green@example.com',
    phone: '+1 234-567-8907',
    company: 'Cloud Services Ltd',
    status: 'Contacted',
    createdAt: '2024-01-22',
  },
];

