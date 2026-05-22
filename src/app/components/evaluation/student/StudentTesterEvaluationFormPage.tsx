import { Link } from 'react-router';
import { ClipboardCheck, HeartHandshake } from 'lucide-react';

const responsibilities = [
  'Issuance and proper discussion of the course syllabus during the first week of the semester',
  'Discussion of fair and consistent classroom rules and procedures during the first week of the semester',
  'Thorough explanation of contents/topics of the courseware',
  'Explanation of the grading system during the first week of classes',
  'Properly administered periodic examinations with guidance and care for the students',
  'Reporting to class regularly',
  'Regular checking of attendance',
  'Propriety and professional decorum (in speech and action)',
  'Personal grooming (neatness and composure)',
  'Starting and finishing the class on time',
  'Demonstration of fairness, impartiality, and confidentiality in dealing with students',
] as const;

const ratingOptions = [
  'Excellent (5)',
  'Very Satisfactory (4)',
  'Satisfactory (3)',
  'Fair (2)',
  'Needs Improvement (1)',
] as const;

export default function StudentTesterEvaluationFormPage() {
  return (
    <div className="min-h-screen border-2 border-sky-500 bg-[linear-gradient(180deg,#f6fbff_0%,#fffdf1_100%)] text-[#123b91]">
      <header className="bg-[#1d47ad] text-white shadow-md">
        <div className="mx-auto flex h-[92px] w-full max-w-[980px] items-center gap-4 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/80 bg-[#fff7d7] text-[#173b91]">
            <HeartHandshake className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">Our Lady of Perpetual Succor College</h1>
            <p className="text-xs text-white/85">Faculty Evaluation Form</p>
            <div className="mt-3 h-1 w-20 rounded-full bg-[#ffcd17]" />
          </div>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-178px)] w-full max-w-[980px] flex-col items-center px-5 pb-7 pt-6">
        <section className="w-full max-w-[620px] rounded-lg border border-[#bfd9fb] bg-white px-5 pb-4 pt-4 shadow-[0_2px_10px_rgba(16,51,113,0.14)]">
          <div className="mb-3 flex items-center gap-2 border-l-[3px] border-[#0f57eb] pl-2">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-[#ffc700] text-[#173b91]">
              <ClipboardCheck className="h-4 w-4" />
            </span>
            <h2 className="text-xs font-bold uppercase tracking-[0] text-[#173b91]">
              I. Non-Instructional Component (Professional Responsibilities & Conduct)
            </h2>
          </div>

          <div className="space-y-2">
            {responsibilities.map((question, questionIndex) => (
              <fieldset key={question} className="border-l-2 border-[#1450d8] pl-3">
                <legend className="mb-0.5 text-[9px] font-semibold leading-3 text-[#173b91]">{question}</legend>
                <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 text-[8px] leading-3 text-[#30507f]">
                  {ratingOptions.map((option, optionIndex) => (
                    <label key={option} className="inline-flex items-center gap-1 whitespace-nowrap text-[8px] font-normal leading-3">
                      <input
                        type="radio"
                        name={`tester-question-${questionIndex}`}
                        value={optionIndex}
                        className="h-2.5 w-2.5 border-[#1d76ff] text-[#1450d8] focus:ring-[#1450d8]"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        </section>

        <Link
          to="/student/evaluation/tester-form/instructional"
          className="mt-8 flex h-9 min-w-24 items-center justify-center rounded-md bg-[#1450e7] px-5 text-xs font-semibold text-white shadow-[0_6px_10px_rgba(20,80,231,0.26)] transition-colors hover:bg-[#0f43ba]"
        >
          Next
        </Link>
      </main>

      <footer className="bg-[#1d47ad] text-center text-white">
        <div className="mx-auto flex h-[86px] max-w-[980px] flex-col items-center justify-center px-5">
          <div className="mb-3 h-1 w-20 rounded-full bg-[#ffcd17]" />
          <p className="text-[10px]">&copy; 2026 Our Lady of Perpetual Succor College</p>
          <p className="mt-2 text-[9px] text-white/70">Your feedback helps us maintain excellence in education</p>
        </div>
      </footer>
    </div>
  );
}
