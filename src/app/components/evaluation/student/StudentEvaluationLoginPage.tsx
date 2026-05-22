import { Link, useNavigate } from 'react-router';
import {
  BadgeCheck,
  BookOpenText,
  ChevronLeft,
  Globe,
  HeartHandshake,
  LockKeyhole,
  Mail,
  MapPinned,
  Newspaper,
  Phone,
  UserRound,
} from 'lucide-react';

const campusImage =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/09582jfOur_Lady_of_Perpetual_Succor_College_Marikina_Cityfvf_01.jpg/960px-09582jfOur_Lady_of_Perpetual_Succor_College_Marikina_Cityfvf_01.jpg';

function EvaluationHeader() {
  return (
    <header className="relative z-10 border-b-2 border-[#19479a] bg-white">
      <div className="mx-auto flex h-[62px] w-full max-w-6xl items-center justify-between gap-5 px-5 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#173b91] bg-[#fff7d7] shadow-sm">
            <HeartHandshake className="h-5 w-5 text-[#173b91]" />
          </div>
          <p className="truncate text-sm font-bold uppercase text-[#173b91]">OLOPSC</p>
        </div>

        <nav className="hidden items-center gap-8 text-xs font-medium sm:flex">
          <Link to="/auth/login" className="transition-colors hover:text-[#f4ad00]">
            Admission
          </Link>
          <a href="#campus" className="inline-flex items-center gap-1 transition-colors hover:text-[#f4ad00]">
            <MapPinned className="h-3 w-3" />
            Campus Map
          </a>
          <a href="#news" className="inline-flex items-center gap-1 transition-colors hover:text-[#f4ad00]">
            <Newspaper className="h-3 w-3" />
            News
          </a>
          <a href="#values" className="transition-colors hover:text-[#f4ad00]">
            About Core Values
          </a>
        </nav>
      </div>
    </header>
  );
}

function EvaluationFooter() {
  return (
    <footer className="relative z-10 border-t-2 border-sky-500 bg-[#133f98] text-white">
      <div className="mx-auto flex h-[60px] w-full max-w-6xl items-center justify-between gap-4 px-5 text-[11px] sm:px-8">
        <a href="tel:+63289423638" className="font-semibold text-[#ffdd3f] hover:text-white">
          Contact
        </a>
        <div className="flex items-center gap-2">
          {[
            { label: 'Phone', icon: Phone },
            { label: 'Email', icon: Mail },
            { label: 'Website', icon: Globe },
          ].map(({ label, icon: Icon }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#19479a] transition-colors hover:bg-[#ffdd3f]"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
        <p className="text-right text-white/75">&copy; 2026 OLOPSC. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Field({
  id,
  label,
  placeholder,
  type = 'text',
  icon: Icon,
}: {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  icon: typeof UserRound;
}) {
  return (
    <label htmlFor={id} className="block text-left">
      <span className="mb-0.5 flex items-center gap-1 text-[11px] font-semibold text-[#173b91]">
        <Icon className="h-3 w-3" />
        {label}
      </span>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="h-6 w-full rounded-md border border-[#8ec0ff] bg-[#f5f8fd]/90 px-2 text-[11px] text-slate-900 outline-none ring-[#1450d8] placeholder:text-slate-400 focus:ring-2"
      />
    </label>
  );
}

export default function StudentEvaluationLoginPage() {
  const navigate = useNavigate();

  const handleTesterLogin = () => {
    navigate('/student/evaluation/tester-form');
  };

  return (
    <div className="min-h-screen overflow-hidden border-2 border-slate-900 bg-[#09398d] text-[#153d91]">
      <EvaluationHeader />

      <main
        id="campus"
        className="relative min-h-[calc(100vh-124px)] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(235, 245, 255, 0.62) 0%, rgba(236, 244, 252, 0.56) 38%, rgba(2, 31, 89, 0.18) 100%), url("${campusImage}")`,
        }}
      >
        <div className="relative mx-auto flex min-h-[calc(100vh-124px)] w-full max-w-6xl flex-col items-center px-5 pb-4 pt-4 sm:px-8">
          <section className="text-center">
            <Link
              to="/student/evaluation"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#173b91] transition-colors hover:text-[#1450d8]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Back to Role Selection
            </Link>
            <h1 className="mt-3 text-xl font-bold leading-none text-[#173b91] sm:text-2xl">
              Our Lady of Perpetual
              <span className="block">Succor College</span>
            </h1>
            <p className="mt-1 text-xs italic text-[#1763d7]">
              Excellence in Education, Service to Community
            </p>
          </section>

          <section className="mt-4 w-full max-w-[312px] rounded-lg border-[3px] border-[#19479a] bg-white px-5 pb-4 pt-4 text-center shadow-[0_10px_24px_rgba(9,34,91,0.28)]">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#ffc400] text-[#173b91]">
              <LockKeyhole className="h-5 w-5 stroke-[2.5]" />
            </div>
            <h2 className="mt-3 text-base font-bold text-[#173b91]">Student Login</h2>
            <p className="mt-1 text-[11px] font-medium text-[#1763d7]">Access Faculty Evaluation System</p>

            <form className="mt-3 space-y-1.5">
              <Field id="student-name" label="Name" placeholder="Enter your name" icon={UserRound} />
              <Field id="student-email" label="School Email" placeholder="name@school.edu" type="email" icon={Mail} />
              <Field id="student-course" label="Course" placeholder="e.g., BS Computer Science" icon={BookOpenText} />
              <Field id="student-password" label="Password" placeholder="Enter your password" type="password" icon={LockKeyhole} />

              <label className="flex items-center gap-2 py-1 text-left text-[11px] font-medium text-[#173b91]">
                <input
                  type="checkbox"
                className="h-3 w-3 rounded border-[#1450d8] text-[#1450d8] focus:ring-[#1450d8]"
                />
                <BadgeCheck className="h-3 w-3 text-emerald-600" />
                Verified Check
              </label>

              <button
                type="button"
                className="flex h-7 w-full items-center justify-center rounded-full bg-[#1450d8] text-xs font-bold text-white shadow-[0_5px_10px_rgba(20,80,216,0.28)] transition-colors hover:bg-[#0f43ba]"
              >
                Login
              </button>
              <button
                type="button"
                onClick={handleTesterLogin}
                className="flex h-7 w-full items-center justify-center rounded-full border border-[#1450d8] bg-white text-xs font-bold text-[#1450d8] transition-colors hover:bg-[#eaf2ff]"
              >
                Tester Login
              </button>
            </form>

            <a href="#" className="mt-3 inline-block text-[11px] font-semibold text-[#1763d7] hover:text-[#173b91]">
              Forgot Password?
            </a>
          </section>
        </div>
      </main>

      <EvaluationFooter />
    </div>
  );
}
