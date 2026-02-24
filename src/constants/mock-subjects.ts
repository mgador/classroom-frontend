export type MockSubject = {
  id: number;
  code: string;
  name: string;
  department: string;
  description: string;
};

export const MOCK_SUBJECTS: MockSubject[] = [
  {
    id: 1,
    code: 'CS101',
    name: 'Introduction to Computer Science',
    department: 'Computer Science',
    description:
      'Foundations of programming, problem solving, and basic algorithms.',
  },
  {
    id: 2,
    code: 'MATH210',
    name: 'Linear Algebra',
    department: 'Mathematics',
    description:
      'Vectors, matrices, and linear transformations with applications.',
  },
  {
    id: 3,
    code: 'BIO150',
    name: 'General Biology',
    department: 'Biology',
    description: 'Core concepts of cell structure, genetics, and evolution.',
  },
];
