import { AuditCategory } from '../models/audit.model';

export const AUDIT_DATA: readonly AuditCategory[] = [
  {
    category: 'Quality Policies',
    files: [
      {
        id: 'QP-001',
        name: 'Quality Management System Manual',
        questions: [
          'Is the document current and within its review period?',
          'Does the document meet applicable regulatory requirements?',
          'Are roles and responsibilities clearly defined?',
          'Is there documented evidence of effective implementation?',
          'Are review, approval, and version control records maintained?',
        ],
      },
      {
        id: 'QP-002',
        name: 'Document Control Procedure',
        questions: [
          'Is there a documented procedure for document creation and approval?',
          'Are document distribution controls in place?',
          'Is there a master list of controlled documents?',
          'Are obsolete documents identified and removed from use?',
          'Is the procedure reviewed at planned intervals?',
        ],
      },
      {
        id: 'QP-003',
        name: 'Internal Audit Policy',
        questions: [
          'Is the audit schedule planned and documented?',
          'Are auditor competency requirements defined?',
          'Is there a process for selecting impartial auditors?',
          'Are audit findings documented with objective evidence?',
          'Are corrective actions tracked to closure?',
        ],
      },
    ],
  },
  {
    category: 'Safety Procedures',
    files: [
      {
        id: 'SP-001',
        name: 'Emergency Response Plan',
        questions: [
          'Are emergency procedures documented and accessible?',
          'Is there a communication plan for emergencies?',
          'Are evacuation routes clearly marked and tested?',
          'Are emergency drills conducted at planned intervals?',
          'Are emergency contacts current and verified?',
        ],
      },
      {
        id: 'SP-002',
        name: 'Hazard Identification Protocol',
        questions: [
          'Is there a systematic process for hazard identification?',
          'Are risk assessments documented for identified hazards?',
          'Are control measures defined and implemented?',
          'Is there a process for reporting near-misses?',
          'Are hazard assessments reviewed after incidents?',
        ],
      },
    ],
  },
  {
    category: 'Training Records',
    files: [
      {
        id: 'TR-001',
        name: 'Staff Competency Framework',
        questions: [
          'Are competency requirements defined for each role?',
          'Is there evidence of competency assessments?',
          'Are training gaps identified and addressed?',
          'Is the framework aligned with current regulations?',
          'Are competency records maintained and accessible?',
        ],
      },
      {
        id: 'TR-002',
        name: 'Continuous Professional Development',
        questions: [
          'Is there a CPD policy in place?',
          'Are individual CPD plans documented?',
          'Is CPD activity tracked and recorded?',
          'Are CPD requirements aligned with professional standards?',
          'Is there a process for evaluating CPD effectiveness?',
        ],
      },
      {
        id: 'TR-003',
        name: 'Onboarding Checklist',
        questions: [
          'Is there a standardized onboarding process?',
          'Are mandatory training requirements identified?',
          'Is onboarding completion tracked and verified?',
          'Are new staff assessed for role-specific competencies?',
          'Is the onboarding process reviewed for effectiveness?',
        ],
      },
    ],
  },
];

export const TOTAL_QUESTIONS = AUDIT_DATA.reduce(
  (sum, cat) => sum + cat.files.reduce((fSum, f) => fSum + f.questions.length, 0),
  0,
);
