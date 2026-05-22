import { useEffect } from 'react';
import { Lightbulb, MessageSquareMore, MonitorSmartphone } from 'lucide-react';

const ratingOptions = [
  'Excellent (5)',
  'Very Satisfactory (4)',
  'Satisfactory (3)',
  'Fair (2)',
  'Needs Improvement (1)',
] as const;

const sections = [
  {
    title: '16) Empowers student participation and creativity by:',
    icon: Lightbulb,
    questions: [
      'a. Encouraging student-led topic discussions or presentations',
      'b. Allowing students to develop their own strategies in presenting lessons',
      'c. Building students\' self-confidence and articulation skills',
      'd. Promoting creativity, critical thinking, and resourcefulness',
    ],
  },
  {
    title: 'Technology Integration in Teaching',
    icon: MonitorSmartphone,
    questions: [
      '17) Use of technology to adapt instructional activities to my needs',
      '18) Use of online tools, software, or references when the instructor/professor creates and administers tests and assessments',
      '19) Use of technological representations (e.g., multimedia, visual demonstrations, video clips, etc.) to demonstrate specific content in the content area',
      '20) Use of varied technologies in facilitating diverse teaching and learning activities',
      '21) Use of technology to facilitate cooperative learning experiences',
    ],
  },
] as const;

const commentFields = [
  {
    id: 'strengths',
    label: 'Strengths of the Faculty',
    placeholder: "Please describe the faculty's strengths...",
  },
  {
    id: 'improvement',
    label: 'Areas for Improvement',
    placeholder: 'Please provide constructive feedback for improvement...',
  },
  {
    id: 'suggestions',
    label: 'Other Comments or Suggestions',
    placeholder: 'Any additional comments or suggestions...',
  },
] as const;

function RatingQuestion({
  question,
  sectionIndex,
  questionIndex,
}: {
  question: string;
  sectionIndex: number;
  questionIndex: number;
}) {
  return (
    <fieldset className="border-l-[3px] border-[#1c74ff] pl-4">
      <legend className="mb-1 text-[10px] font-semibold leading-4 text-[#173b91]">{question}</legend>
      <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 text-[#30507f]">
        {ratingOptions.map((option, optionIndex) => (
          <label key={option} className="inline-flex items-center gap-1 whitespace-nowrap text-[8px] font-normal leading-3">
            <input
              type="radio"
              name={`final-${sectionIndex}-${questionIndex}`}
              value={optionIndex}
              className="h-2.5 w-2.5 border-[#1d76ff] text-[#1450d8] focus:ring-[#1450d8]"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function StudentTesterFinalPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f7fbff_0%,#fffdf5_100%)] px-2 pb-8 pt-5 text-[#123b91]">
      <main className="mx-auto w-full max-w-[760px] space-y-6">
        {sections.map(({ title, icon: Icon, questions }, sectionIndex) => (
          <section
            key={title}
            className="rounded-lg border border-[#bfd9fb] bg-white px-5 pb-5 pt-4 shadow-[0_2px_10px_rgba(16,51,113,0.14)]"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#ffc700] text-[#173b91]">
                <Icon className="h-4 w-4" />
              </span>
              <h1 className="text-sm font-bold leading-5 text-[#173b91]">{title}</h1>
            </div>

            <div className="space-y-4">
              {questions.map((question, questionIndex) => (
                <RatingQuestion
                  key={question}
                  question={question}
                  sectionIndex={sectionIndex}
                  questionIndex={questionIndex}
                />
              ))}
            </div>
          </section>
        ))}

        <section className="rounded-lg border border-[#bfd9fb] bg-white px-5 pb-5 pt-4 shadow-[0_2px_10px_rgba(16,51,113,0.14)]">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1450e7] text-white">
              <MessageSquareMore className="h-4 w-4" />
            </span>
            <h2 className="text-sm font-bold text-[#173b91]">Additional Comments</h2>
          </div>

          <div className="space-y-3">
            {commentFields.map(({ id, label, placeholder }) => (
              <label key={id} htmlFor={id} className="block text-[10px] font-semibold text-[#173b91]">
                {label}
                <textarea
                  id={id}
                  rows={3}
                  placeholder={placeholder}
                  className="mt-1 w-full resize-none rounded-md border border-[#bfd9fb] bg-[#f5f7fb] px-3 py-2 text-xs font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-[#1450e7]"
                />
              </label>
            ))}
          </div>
        </section>

        <div className="flex justify-center">
          <button
            type="button"
            className="flex h-10 min-w-44 items-center justify-center rounded-md bg-[#1450e7] px-6 text-xs font-semibold text-white shadow-[0_6px_10px_rgba(20,80,231,0.26)] transition-colors hover:bg-[#0f43ba]"
          >
            Submit Evaluation
          </button>
        </div>
      </main>
    </div>
  );
}
