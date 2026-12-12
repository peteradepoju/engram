// What Engram keeps for you. Every collection merges field by field (see crdt.ts), so two
// devices editing at once both keep their edits.
//
// Field names follow the old Postgres columns, so the screens did not have to be rewritten
// when the database went away.

export type PaperStatus = "unread" | "skimmed" | "read" | "deep";
export type QuestionStatus = "open" | "promoted" | "parked" | "answered";
export type ProjectStage = "question" | "hypothesis" | "plan" | "running" | "outline" | "drafting" | "submitted" | "published";
export type ApplicationStatus = "researching" | "contacted" | "preparing" | "submitted" | "interview" | "offer" | "declined" | "rejected";

type Deletable = { deleted?: boolean };
type Fields = Record<string, unknown>;

export interface Settings {
  id: "main";
  display_name: string;
  timezone: string;
  start_date: string | null; // YYYY-MM-DD, the Monday the course starts for you
  tutor_enabled: boolean;
  /** Your own Gemini key. It stays on your devices and in your Drive; Engram has no server to send it to. */
  gemini_key: string;
  gemini_model: string;
}

/** One per lesson you have finished. The id is the lesson id, e.g. "w004d2". */
export interface LessonDone extends Deletable { id: string; completed_at: string }
/** One per day you studied. The id is the date in your timezone, "YYYY-MM-DD". */
export interface StudyDay extends Deletable { id: string; minutes: number }
/** One per code cell or exercise. The id is the item id. */
export interface ExerciseResult extends Deletable { id: string; ok: boolean; attempts: number; answer: string; updated_at: string }
export interface QuizAttempt extends Deletable { id: string; quiz_id: string; score: number; total: number; created_at: string }
/** A spaced-review card. `state` is the FSRS card plus its front, back and source. */
export interface CardRec extends Deletable { id: string; due: string; state: Fields; updated_at: string }
export interface PaperNote extends Deletable { id: string; status: PaperStatus; notes: string; critique: Fields; updated_at: string }
export interface JournalEntry extends Deletable { id: string; source: string | null; body: string; created_at: string }
export interface Question extends Deletable { id: string; journal_id: string | null; text: string; tags: string[]; status: QuestionStatus; created_at: string }
export interface Project extends Deletable {
  id: string; question_id: string | null; title: string; stage: ProjectStage;
  hypothesis: Fields; plan: Fields; outline: Fields; results: string;
  venue: string | null; deadline: string | null; submission_status: string | null;
  is_public: boolean; created_at: string; updated_at: string;
}
export interface Draft extends Deletable { id: string; project_id: string; title: string; url: string | null; notes: string; created_at: string }
export interface Application extends Deletable {
  id: string; programme: string; institution: string | null; country: string | null;
  deadline: string | null; status: ApplicationStatus; url: string | null; notes: string; created_at: string;
}

export interface Collections {
  settings: Settings;
  lessons: LessonDone;
  days: StudyDay;
  exercises: ExerciseResult;
  quizzes: QuizAttempt;
  cards: CardRec;
  paperNotes: PaperNote;
  journal: JournalEntry;
  questions: Question;
  projects: Project;
  drafts: Draft;
  applications: Application;
}

export type CollName = keyof Collections;

export const COLLECTIONS: CollName[] = [
  "settings", "lessons", "days", "exercises", "quizzes", "cards",
  "paperNotes", "journal", "questions", "projects", "drafts", "applications",
];

export const DEFAULT_SETTINGS: Settings = {
  id: "main",
  display_name: "",
  timezone: "Africa/Lagos",
  start_date: null,
  tutor_enabled: true,
  gemini_key: "",
  gemini_model: "gemini-flash-latest",
};

/** A short, sortable id for a new record. */
export const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;

/** A fresh project record, with the empty shapes the editor expects. */
export function newProject(title: string, questionId: string | null = null): Project {
  const now = new Date().toISOString();
  return {
    id: newId(), question_id: questionId, title, stage: "question",
    hypothesis: {}, plan: {}, outline: {}, results: "",
    venue: null, deadline: null, submission_status: null,
    is_public: false, created_at: now, updated_at: now,
  };
}
