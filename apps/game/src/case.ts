import data from '../../../cases/case-001/public.json';

export type SuspectId = 'A' | 'B' | 'C';
export const caseData = data as Omit<typeof data, 'suspects'> & {
  suspects: { id: SuspectId; name: string; role: string; alibi: string }[];
};
