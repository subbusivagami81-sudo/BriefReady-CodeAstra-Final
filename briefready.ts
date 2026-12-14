export type RequirementClassification =
  | 'CONFIRMED'
  | 'UNCLEAR'
  | 'MISSING'
  | 'NOT_APPLICABLE'
  | 'CONTRADICTION';

export type CategoryKey =
  | 'projectObjective'
  | 'targetAudience'
  | 'scopeDeliverables'
  | 'functionalRequirements'
  | 'contentResponsibilities'
  | 'designExpectations'
  | 'timeline'
  | 'budget'
  | 'technicalRequirements'
  | 'acceptanceCriteria';

export interface CategoryWeightConfig {
  key: CategoryKey;
  label: string;
  weight: number;
}

export interface ExtractedRequirementItem {
  id: string;
  category: CategoryKey;
  categoryLabel: string;
  title: string;
  detail: string;
  evidence: string;
  classification: RequirementClassification;
  explanation: string;
  unresolvedDetails?: string;
}

export interface CategoryAnalysisResult {
  key: CategoryKey;
  label: string;
  weight: number;
  classification: RequirementClassification;
  earnedWeight: number;
  applicable: boolean;
  items: ExtractedRequirementItem[];
  summary: string;
}

export interface ContradictionItem {
  id: string;
  type: 'deadline' | 'scope' | 'quantity' | 'responsibility' | 'requirement';
  title: string;
  statementA: string;
  statementB: string;
  reason: string;
  clarificationRequired: string;
  impactOnDelivery: string;
  severity: 'moderate' | 'serious';
}

export interface RiskFactorResult {
  id: string;
  name: string;
  basePoints: number;
  likelihood: number; // 1 - 5
  impact: number; // 1 - 5
  contribution: number;
  evidence: string;
  explanation: string;
  recommendedAction: string;
}

export type RiskClassification =
  | 'Low Risk'
  | 'Moderate Risk'
  | 'High Risk'
  | 'Very High Risk'
  | 'Critical Risk';

export type CompletenessClassification =
  | 'Very Low'
  | 'Low'
  | 'Moderate'
  | 'High'
  | 'Very High';

export interface ClarificationQuestion {
  id: string;
  category: CategoryKey;
  categoryLabel: string;
  priority: 'Critical' | 'High' | 'Medium';
  question: string;
  reason: string;
}

export interface TimelineEventExtracted {
  id: string;
  label: string;
  dateText: string;
  isFinalDelivery: boolean;
  evidence: string;
}

export interface ValidationCheckResult {
  name: string;
  passed: boolean;
  note: string;
}

export interface StructuredBriefDraft {
  projectName: string;
  summary: string;
  targetAudience: string;
  confirmedScope: string[];
  functionalSpecs: string[];
  contentPlan: string;
  designDirection: string;
  confirmedTimeline: string[];
  budgetNotes: string;
  technicalNotes: string;
  acceptanceStandards: string[];
  openClarifications: string[];
}

export interface BriefAnalysisResult {
  isValidInput: boolean;
  validationError?: string;
  originalMessage: string;
  analyzedAt: string;
  categories: CategoryAnalysisResult[];
  confirmedItems: ExtractedRequirementItem[];
  unclearItems: ExtractedRequirementItem[];
  missingItems: ExtractedRequirementItem[];
  contradictions: ContradictionItem[];
  timelineEvents: TimelineEventExtracted[];
  completeness: {
    score: number;
    earnedWeight: number;
    applicableWeight: number;
    classification: CompletenessClassification;
    lowInfoNotice?: string;
  };
  risk: {
    score: number;
    classification: RiskClassification;
    limitedAssessmentNotice?: string;
    seriousContradictionWarning?: string;
    factors: RiskFactorResult[];
    explanation: string;
  };
  clarificationQuestions: ClarificationQuestion[];
  recommendedNextActions: string[];
  structuredBrief: StructuredBriefDraft;
  validationChecks: ValidationCheckResult[];
}

export type BriefStatus =
  | 'Draft'
  | 'In Clarification'
  | 'Ready for Approval'
  | 'Approved'
  | 'Changes Requested';

export type ApprovalStatus = 'Pending' | 'Approved' | 'Changes Requested';

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed' | 'Blocked';

export interface TimelineTask {
  id: string;
  title: string;
  milestoneId: string;
  estimatedDays: number;
  status: TaskStatus;
  sourceType: 'Confirmed' | 'Pending Decision';
  dependsOnTaskId?: string;
  evidence?: string;
}

export interface TimelineMilestone {
  id: string;
  title: string;
  targetDateLabel: string;
  isClientConfirmedDate: boolean;
  estimatedDurationLabel: string;
  notes: string;
}

export interface ProjectTimeline {
  milestones: TimelineMilestone[];
  tasks: TimelineTask[];
  lockedByApproval: boolean;
  lastUpdated: string;
}

export interface BriefVersionSnapshot {
  versionNumber: number;
  createdAt: string;
  changeSummary: string;
  brief: StructuredBriefDraft;
  confirmedList: string[];
  addedRequirements: string[];
  modifiedRequirements: string[];
  removedRequirements: string[];
}

export interface ApprovalRecord {
  status: ApprovalStatus;
  approvedVersion?: number;
  timestamp?: string;
  requestedChanges?: string;
  clientReviewerName?: string;
  requiresReapproval?: boolean;
}

export interface ScopeGuardItem {
  id: string;
  text: string;
  classification: 'In-Scope' | 'Out-of-Scope' | 'Unclear';
  rationale: string;
  possibleImpact: string;
  decision?: 'Accepted as In-Scope' | 'Marked as Change Request' | 'Clarification Requested';
}

export interface ScopeGuardEvaluation {
  id: string;
  createdAt: string;
  requestText: string;
  items: ScopeGuardItem[];
}

export interface ProjectBriefRecord {
  id: string;
  userId: string;
  projectName: string;
  status: BriefStatus;
  approvalStatus: ApprovalStatus;
  createdAt: string;
  updatedAt: string;
  originalMessage: string;
  analysis: BriefAnalysisResult;
  editableBrief: StructuredBriefDraft;
  currentVersion: number;
  versions: BriefVersionSnapshot[];
  timeline: ProjectTimeline;
  approval: ApprovalRecord;
  approvedSnapshot?: {
    versionNumber: number;
    brief: StructuredBriefDraft;
    confirmedScope: string[];
    functionalSpecs: string[];
    timeline: ProjectTimeline;
    approvedAt: string;
  };
  scopeEvaluations: ScopeGuardEvaluation[];
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  briefId: string;
  projectName: string;
  action: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  authMode: 'supabase' | 'demo';
  roleTitle?: string;
}

export interface AppPreferences {
  defaultCurrency: string;
  compactTables: boolean;
  reducedAnimations: boolean;
}

export type SmartPromptCategoryLabel =
  | 'Project Objectives'
  | 'Target Audience'
  | 'Scope and Deliverables'
  | 'Functional Requirements'
  | 'Content Responsibilities'
  | 'Design and Branding'
  | 'Technical Requirements'
  | 'Platform and Device Compatibility'
  | 'Third-Party Integrations'
  | 'Security and Privacy'
  | 'Timeline and Milestones'
  | 'Budget'
  | 'Maintenance and Support'
  | 'Acceptance Criteria';

export interface SmartPromptQuestion {
  id: string;
  categoryKey: CategoryKey;
  categoryLabel: SmartPromptCategoryLabel;
  status: 'MISSING' | 'UNCLEAR' | 'CONTRADICTION';
  importance: 'Essential' | 'Optional';
  whatIsMissingOrUnclear: string;
  question: string;
  helperTip?: string;
  inputType: 'text' | 'textarea' | 'choice_or_text';
  alreadyConfirmedSummary?: string;
  contradictionDetail?: {
    contradictionId: string;
    statementA: string;
    statementB: string;
    conflictType: ContradictionItem['type'];
  };
  options?: Array<{
    key: 'A' | 'B';
    label: string;
    value: string;
  }>;
}

export interface SmartPromptAnswer {
  questionId: string;
  text: string;
  skipped: boolean;
  selectedChoice?: 'A' | 'B' | 'custom';
}

export interface ResolvedContradictionSummary {
  contradictionId: string;
  title: string;
  statementA: string;
  statementB: string;
  resolution: string;
}

export interface PromptSectionOutput {
  id: string;
  title: string;
  content: string;
  source: 'confirmed' | 'clarified' | 'optional';
}

export interface SmartPromptGenerationResult {
  consolidatedText: string;
  initialAnalysis: BriefAnalysisResult;
  reassessedAnalysis: BriefAnalysisResult;
  resolvedContradictions: ResolvedContradictionSummary[];
  incorporatedAnswers: Array<{
    questionId: string;
    categoryLabel: SmartPromptCategoryLabel;
    question: string;
    answer: string;
  }>;
  skippedOptionalQuestions: Array<{
    questionId: string;
    categoryLabel: SmartPromptCategoryLabel;
    question: string;
  }>;
  unresolvedEssentialQuestions: Array<{
    questionId: string;
    categoryLabel: SmartPromptCategoryLabel;
    question: string;
    reason: string;
  }>;
  uncertainAnswers: Array<{
    questionId: string;
    categoryLabel: SmartPromptCategoryLabel;
    answer: string;
  }>;
  sections: PromptSectionOutput[];
  completePromptText: string;
  summaryMetrics: {
    initialCompleteness: number;
    updatedCompleteness: number;
    initialRiskScore: number;
    updatedRiskScore: number;
    initialRiskClass: RiskClassification;
    updatedRiskClass: RiskClassification;
    remainingContradictions: number;
  };
}

