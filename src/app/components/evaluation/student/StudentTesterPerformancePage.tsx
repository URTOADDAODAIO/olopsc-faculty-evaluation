import { Link } from 'react-router';
import { useEffect } from 'react';
import { Award, Lightbulb } from 'lucide-react';

const ratingOptions = [
  'Excellent (5)',
  'Very Satisfactory (4)',
  'Satisfactory (3)',
  'Fair (2)',
  'Needs Improvement (1)',
] as const;

const sections = [
  {
    title: '6) My class standing was based on:',
    icon: Lightbulb,
    questions: [
      'a. Results of minor and major tests administered by my instructor/professor',
      'b. Justifiable grades for written outputs, projects, and recitations',
      'c. Issuance of periodic grades during grade consultations',
      'd. Verification of grades (when necessary) through the grading sheet',
      'e. Timely return of outputs (quizzes, seatworks, task sheets, and other requirements)',
    ],
  },
  {
    title: 'Performance, Welfare & Professional Development',
    icon: Award,
    questions: [
      '7) My performance as reflected on the grades I earned',
      '8) Appropriateness and reasonability of course requirements',
      '9) Usefulness and importance of the things I learn in class',
      '10) Concern of my instructor/professor for my welfare',
      '11) Understanding of the lesson objectives based on how clearly the instructor/professor states the goals or intended learning outcomes at the beginning of the lesson',
      '12) Feeling of inclusion in class based on the instructor/professor\'s consideration of different learning abilities, styles, and backgrounds',
      '13) Opportunity to ask questions or seek help based on the instructor/professor\'s openness to questions and availability for academic consultation when needed',
      '14) Comfort and focus in class based on how the instructor/professor maintains classroom order, addresses misbehavior fairly, and creates a respectful learning environment',
      '15) Development as a future professional based on how the instructor/professor connects lessons to my future field of work or real-life practice',
    ],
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
              name={`performance-${sectionIndex}-${questionIndex}`}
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

export default function StudentTesterPerformancePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  return (
    <div className="min-h-screen border-2 border-sky-500 bg-[linear-gradient(180deg,#f7fbff_0%,#fffdf5_100%)] px-2 py-3 text-[#123b91]">
      <main className="w-full max-w-[760px] space-y-6">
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
        <div className="flex justify-center pb-6">
          <Link
            to="/student/evaluation/tester-form/final"
            className="flex h-9 min-w-24 items-center justify-center rounded-md bg-[#1450e7] px-5 text-xs font-semibold text-white shadow-[0_6px_10px_rgba(20,80,231,0.26)] transition-colors hover:bg-[#0f43ba]"
          >
            Next
          </Link>
        </div>
      </main>
    </div>
  );
}
