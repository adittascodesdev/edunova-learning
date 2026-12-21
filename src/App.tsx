
import {
  BookOpen,
  GraduationCap,
  Trophy,
  ArrowRight,
  Play,
  Menu,
  Search,
  Sparkles,
  Atom,
  Calculator,
  FlaskConical,
  Globe,
  Star
} from 'lucide-react'

const subjects = [
  { name: 'Mathematics', bn: 'গণিত', icon: Calculator, color: 'blue' },
  { name: 'Physics', bn: 'পদার্থবিজ্ঞান', icon: Atom, color: 'purple' },
  { name: 'Chemistry', bn: 'রসায়ন', icon: FlaskConical, color: 'orange' },
  { name: 'English', bn: 'ইংরেজি', icon: Globe, color: 'green' }
]

const classes = [6, 7, 8, 9, 10]

function App() {
  return (
    <div className="min-h-screen text-slate-800">

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <a href="#" className="flex items-center gap-2">
            <div className="rounded-xl bg-blue-600 p-2 text-white">
              <GraduationCap size={25} />
            </div>
            <span className="text-2xl font-extrabold tracking-tight">
              Edu<span className="text-blue-600">Nova</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 font-semibold md:flex">
            <a href="#" className="text-blue-600">Home</a>
            <a href="#classes" className="hover:text-blue-600">Classes</a>
            <a href="#subjects" className="hover:text-blue-600">Subjects</a>
            <a href="#features" className="hover:text-blue-600">Features</a>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <button className="rounded-xl px-4 py-2 font-semibold hover:bg-blue-50">
              Login
            </button>
            <button className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700">
              Get Started
            </button>
          </div>

          <button className="rounded-xl border bg-white p-2 md:hidden">
            <Menu />
          </button>
        </nav>
      </header>

      {/* Hero */}
      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              <Sparkles size={16} />
              Smart Learning Platform
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              শেখার নতুন
              <span className="block text-blue-600">
                জগতে স্বাগতম!
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Class 6 থেকে Class 10 পর্যন্ত তোমার পড়াশোনাকে
              আরও সহজ, আনন্দদায়ক ও কার্যকর করতে EduNova
              রয়েছে তোমার পাশে।
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#classes" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-xl shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700">
                Explore Classes <ArrowRight size={19} />
              </a>

              <a href="#features" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 font-bold transition hover:bg-slate-50">
                <Play size={18} /> Explore More
              </a>
            </div>

            <div className="mt-10 flex items-center gap-5">
              <div className="flex -space-x-3">
                <div className="h-10 w-10 rounded-full border-2 border-white bg-blue-200" />
                <div className="h-10 w-10 rounded-full border-2 border-white bg-purple-200" />
                <div className="h-10 w-10 rounded-full border-2 border-white bg-orange-200" />
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  <Star size={15} fill="currentColor" />
                  <Star size={15} fill="currentColor" />
                  <Star size={15} fill="currentColor" />
                  <Star size={15} fill="currentColor" />
                  <Star size={15} fill="currentColor" />
                </div>
                <p className="text-sm text-slate-500">
                  Your journey starts here
                </p>
              </div>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative">
            <div className="absolute inset-5 rounded-full bg-blue-200/50 blur-3xl" />

            <div className="relative rounded-[2rem] border border-white bg-white/60 p-7 shadow-2xl shadow-blue-100 backdrop-blur-xl sm:p-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Your Learning Space
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold">
                    Keep Growing!
                  </h2>
                </div>
                <div className="rounded-2xl bg-blue-100 p-3 text-blue-600">
                  <BookOpen size={27} />
                </div>
              </div>

              <div className="my-8 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-7 text-white">
                <Sparkles size={30} />
                <h3 className="mt-5 text-2xl font-bold">
                  Learn Without Limits
                </h3>
                <p className="mt-2 text-sm text-blue-100">
                  Discover. Practice. Achieve.
                </p>
                <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-3/4 rounded-full bg-white" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-purple-50 p-5">
                  <BookOpen className="text-purple-600" />
                  <h3 className="mt-3 text-2xl font-extrabold">05</h3>
                  <p className="text-sm text-slate-500">Classes</p>
                </div>
                <div className="rounded-2xl bg-orange-50 p-5">
                  <Trophy className="text-orange-600" />
                  <h3 className="mt-3 text-2xl font-extrabold">Quiz</h3>
                  <p className="text-sm text-slate-500">Practice daily</p>
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* Classes */}
        <section id="classes" className="bg-white/70 px-5 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <span className="font-bold text-blue-600">OUR CLASSES</span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Choose Your Class
              </h2>
              <p className="mt-3 text-slate-500">
                নিজের শ্রেণি নির্বাচন করে শেখা শুরু করো।
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {classes.map((item) => (
                <button key={item} className="group rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-sm transition hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-extrabold text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    {item}
                  </div>
                  <h3 className="mt-4 text-lg font-bold">
                    Class {item}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Explore Learning
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Subjects */}
        <section id="subjects" className="mx-auto max-w-7xl px-5 py-20">
          <div className="mb-10">
            <span className="font-bold text-blue-600">SUBJECTS</span>
            <h2 className="mt-3 text-3xl font-extrabold">
              Explore Your Subjects
            </h2>
            <p className="mt-3 text-slate-500">
              প্রতিটি বিষয়ে দক্ষতা অর্জন করো।
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {subjects.map((subject) => {
              const Icon = subject.icon

              return (
                <div key={subject.name} className="rounded-3xl border border-white bg-white/70 p-6 shadow-lg shadow-slate-100 backdrop-blur-xl transition hover:-translate-y-2">
                  <div className="mb-5 inline-flex rounded-2xl bg-blue-50 p-4 text-blue-600">
                    <Icon size={27} />
                  </div>
                  <h3 className="text-lg font-bold">{subject.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {subject.bn}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-blue-950 px-5 py-20 text-white">
          <div className="mx-auto max-w-7xl text-center">
            <Sparkles className="mx-auto text-blue-300" size={32} />
            <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
              Everything You Need to Learn
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-blue-200">
              এক জায়গায় প্রয়োজনীয় Learning Resources,
              Online Quiz এবং Question Bank।
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {[
                ['Video Classes', 'শিক্ষামূলক ভিডিও ক্লাস'],
                ['Online Quiz', 'নিজেকে যাচাই করার সুযোগ'],
                ['Question Bank', 'প্রচুর অনুশীলন প্রশ্ন']
              ].map(([title, desc]) => (
                <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-lg">
                  <BookOpen className="mx-auto text-blue-300" size={30} />
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-blue-200">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-950 px-5 py-10 text-center text-slate-400">
        <h2 className="text-2xl font-extrabold text-white">
          Edu<span className="text-blue-500">Nova</span>
        </h2>
        <p className="mt-3 text-sm">
          Learn Today. Lead Tomorrow.
        </p>
        <p className="mt-6 text-xs">
          © 2026 EduNova. All rights reserved.
        </p>
      </footer>

    </div>
  )
}

export default App
