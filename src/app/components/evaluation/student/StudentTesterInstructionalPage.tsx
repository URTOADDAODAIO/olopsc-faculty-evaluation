import { Link } from 'react-router';
import { useEffect } from 'react';
import { BookOpenCheck, HeartHandshake, MessageSquareText, Star } from 'lucide-react';

const ratingOptions = [
  'Excellent (5)',
  'Very Satisfactory (4)',
  'Satisfactory (3)',
  'Fair (2)',
  'Needs Improvement (1)',
] as const;

const sections = [
  {
    title: 'II. Instructional Component - My understanding of the topic discussed by my instructor/professor was based on:',
    icon: BookOpenCheck,
    questions: [
      'a. Clarity of explanation and details as written in the course syllabus',
      'b. Provision of examples and real-life situations for better understanding',
      'c. Inclusion of trends and updates in relation to current events, developments, and emerging societal issues',
      'd. Relevance of content and topics to actual and real-life situations',
    ],
  },
  {
    title: 'My interest to continue listening and paying attention was influenced by:',
    icon: MessageSquareText,
    questions: [
      'a. Presentation of the lesson in an interesting and organized manner',
      'b. Use of teaching or visual aids and materials whenever applicable and needed',
      'c. Enthusiasm of the instructor/professor in carrying on a lively and engaging discussion',
    ],
  },
  {
    title: 'Learning Engagement & Classroom Experience',
    icon: Star,
    questions: [
      '3) Productivity of time spent in class',
      '4) Motivation that drives me to participate in class discussion or interaction',
      '5) The challenge I experience to think, analyze, and be creative in class',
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
    <fieldset className="border-l-2 border-[#1450d8] pl-3">
      <legend className="mb-1 text-[10px] font-semibold leading-4 text-[#173b91]">{question}</legend>
      <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 text-[#30507f]">
        {ratingOptions.map((option, optionIndex) => (
          <label key={option} className="inline-flex items-center gap-1 whitespace-nowrap text-[8px] font-normal leading-3">
            <input
              type="radio"
              name={`instructional-${sectionIndex}-${questionIndex}`}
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

export default function StudentTesterInstructionalPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  return (
    <div className="min-h-screen border-2 border-sky-500 bg-[linear-gradient(180deg,#f7fbff_0%,#fffdf5_100%)] text-[#123b91]">
      <header className="bg-[#1d47ad] text-white shadow-md">
        <div className="mx-auto flex min-h-[174px] w-full max-w-[980px] flex-col justify-center px-6">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/80 bg-[#fff7d7] text-[#173b91]">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">Our Lady of Perpetual Succor College</h1>
              <p className="text-xs text-white/85">Faculty Evaluation Form</p>
            </div>
          </div>

          <div className="mt-5 w-full max-w-[760px] rounded-lg bg-[#2450bd] px-4 py-3 text-xs shadow-sm">
            <p className="text-white/70">Evaluating:</p>
            <p className="font-bold text-white">Data Structures and Algorithms (CS301)</p>
            <p className="mt-2 text-white/80">Instructor: Dr. Robert Martinez</p>
          </div>

          <div className="mt-4 h-1 w-20 rounded-full bg-[#ffcd17]" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[980px] px-5 py-7">
        <div className="w-full max-w-[760px] space-y-6">
          {sections.map(({ title, icon: Icon, questions }, sectionIndex) => (
            <section
              key={title}
              className="rounded-lg border border-[#bfd9fb] bg-white px-5 pb-5 pt-4 shadow-[0_2px_10px_rgba(16,51,113,0.14)]"
            >
              <div className="mb-5 flex items-start gap-3">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md bg-[#ffc700] text-[#173b91]">
                  <Icon className="h-4 w-4" />
                </span>
                <h2 className="pt-0.5 text-sm font-bold leading-5 text-[#173b91]">{title}</h2>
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
          <div className="flex justify-center pb-4">
            <Link
              to="/student/evaluation/tester-form/performance"
              className="flex h-9 min-w-24 items-center justify-center rounded-md bg-[#1450e7] px-5 text-xs font-semibold text-white shadow-[0_6px_10px_rgba(20,80,231,0.26)] transition-colors hover:bg-[#0f43ba]"
            >
              Next
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
