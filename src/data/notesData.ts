export interface NoteItem {
    id: string;
    title: string;
    category: 'work' | 'personal' | 'ideas';
    content: string;
    createdAt: string;
}

export const initialNotes: NoteItem[] = [
    {
        id: '1',
        title: 'Project Ideas',
        category: 'ideas',
        content: 'Need to think about the new UI components and how they can be reusable across different projects.',
        createdAt: new Date().toISOString(),
    },
    {
        id: '2',
        title: 'Meeting Notes: Q3 Review',
        category: 'work',
        content: 'Discussed the progress of Q3 goals. We are on track for the new release, but need to focus on marketing.',
        createdAt: new Date().toISOString(),
    },
    {
        id: '3',
        title: 'Grocery List',
        category: 'personal',
        content: '- Milk\n- Eggs\n- Bread\n- Apples\n- Coffee beans',
        createdAt: new Date().toISOString(),
    }
];
