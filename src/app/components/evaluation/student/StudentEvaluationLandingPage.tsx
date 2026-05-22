import { Link } from 'react-router';
import {
  GraduationCap,
  MapPinned,
  Newspaper,
  ShieldCheck,
  UsersRound,
  HeartHandshake,
  Phone,
  Mail,
  Globe,
} from 'lucide-react';

const campusImage =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/09582jfOur_Lady_of_Perpetual_Succor_College_Marikina_Cityfvf_01.jpg/960px-09582jfOur_Lady_of_Perpetual_Succor_College_Marikina_Cityfvf_01.jpg';

const roleCards = [
  {
    title: 'Student',
    description: 'Access the faculty evaluation form to provide feedback',
    action: 'Student Login',
    to: '/student/evaluation/login',
    icon: GraduationCap,
    iconTone: 'bg-[#dceafe] text-[#194798]',
    buttonTone: 'bg-[#1450d8] hover:bg-[#0f43ba]',
  },
  {
    title: 'Professor',
    description: 'View your evaluation results and feedback',
    action: 'Professor Login',
    to: '/auth/login',
    icon: UsersRound,
    iconTone: 'bg-[#fff4bd] text-[#17408d]',
    buttonTone: 'bg-[#f5ae00] hover:bg-[#dc9800]',
  },
  {
    title: 'Admin',
    description: 'Manage the evaluation system and view reports',
    action: 'Admin Login',
    to: '/auth/login',
    icon: ShieldCheck,
    iconTone: 'bg-[#d7e8ff] text-[#194798]',
    buttonTone: 'bg-[#173b91] hover:bg-[#123278]',
  },
] as const;

export default function StudentEvaluationLandingPage() {
  return (
    <div className="min-h-screen overflow-hidden border-2 border-sky-500 bg-[#09398d] text-[#153d91]">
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

      <main
        id="campus"
        className="relative min-h-[calc(100vh-124px)] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(236, 246, 255, 0.7) 0%, rgba(233, 242, 251, 0.55) 34%, rgba(4, 31, 92, 0.18) 100%), url("${campusImage}")`,
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.18),rgba(255,255,255,0.02))]" />

        <div className="relative mx-auto flex min-h-[calc(100vh-124px)] w-full max-w-6xl flex-col items-center px-5 pb-8 pt-14 sm:px-8 sm:pt-16">
          <section className="text-center">
            <h1 className="text-2xl font-bold leading-tight text-[#173b91] sm:text-4xl">
              Our Lady of Perpetual Succor College
            </h1>
            <p className="mt-1 text-xs italic text-[#1763d7] sm:text-sm">
              Excellence in Education, Service to Community
            </p>
            <h2 className="mt-5 text-base font-semibold text-[#173b91] sm:text-lg">
              Faculty Evaluation System
            </h2>
            <p className="mt-1 text-xs text-[#1763d7] sm:text-sm">Please select your role to continue</p>
          </section>

          <section className="mt-8 grid w-full max-w-[760px] gap-5 md:grid-cols-3">
            {roleCards.map(({ title, description, action, to, icon: Icon, iconTone, buttonTone }) => (
              <article
                key={title}
                className="flex min-h-[250px] flex-col items-center rounded-lg border-[3px] border-[#19479a] bg-white px-5 pb-5 pt-7 text-center shadow-[0_10px_20px_rgba(9,34,91,0.24)]"
              >
                <div className={`flex h-[74px] w-[74px] items-center justify-center rounded-full ${iconTone}`}>
                  <Icon className="h-10 w-10 stroke-[2.4]" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#173b91]">{title}</h3>
                <p className="mt-2 min-h-[38px] max-w-[180px] text-xs leading-4 text-[#1763d7]">
                  {description}
                </p>
                <Link
                  to={to}
                  className={`mt-auto flex h-9 w-full max-w-[180px] items-center justify-center rounded-full text-xs font-semibold text-white shadow-sm transition-colors ${buttonTone}`}
                >
                  {action}
                </Link>
              </article>
            ))}
          </section>
        </div>
      </main>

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
    </div>
  );
}
