
import { useState } from 'react'
import {
  GraduationCap, LayoutDashboard, BookOpen, Library,
  ClipboardCheck, Trophy, Bell, Search, Menu, X,
  ArrowUpRight, ArrowRight, Play, Sparkles,
  Atom, Calculator, FlaskConical, Brain,
  Globe, ChevronRight, Zap, Target, Clock,
  ChartNoAxesCombined, Layers3, BookMarked
} from 'lucide-react'

const classes = [6, 7, 8, 9, 10]

const subjects = [
  { name: 'Mathematics', bn: 'গণিত', icon: Calculator, color: 'blue' },
  { name: 'Physics', bn: 'পদার্থবিজ্ঞান', icon: Atom, color: 'violet' },
  { name: 'Chemistry', bn: 'রসায়ন', icon: FlaskConical, color: 'orange' },
  { name: 'Biology', bn: 'জীববিজ্ঞান', icon: Brain, color: 'green' },
  { name: 'English', bn: 'ইংরেজি', icon: Globe, color: 'pink' },
  { name: 'Science', bn: 'সাধারণ বিজ্ঞান', icon: Layers3, color: 'cyan' }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedClass, setSelectedClass] = useState(10)
  const [search, setSearch] = useState('')

  const filteredSubjects = subjects.filter(subject =>
    `${subject.name} ${subject.bn}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app-shell">

      {/* SIDEBAR */}
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <a href="#" className="logo">
          <span className="logo-mark"><GraduationCap size={25} /></span>
          <span>Edu<span>Nova</span><small>LEARN WITHOUT LIMITS</small></span>
        </a>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <a href="#home" className="side-link active">
            <LayoutDashboard size={19} /> Overview
          </a>
          <a href="#classes" className="side-link">
            <BookOpen size={19} /> My Classes
          </a>
          <a href="#subjects" className="side-link">
            <Library size={19} /> Subjects
          </a>
          <a href="#learning" className="side-link">
            <Play size={19} /> Video Lessons
          </a>
          <a href="#quiz" className="side-link">
            <ClipboardCheck size={19} /> Online Quiz
          </a>
          <a href="#quiz" className="side-link">
            <BookMarked size={19} /> Question Bank
          </a>
        </nav>

        <div className="sidebar-label second-label">YOUR SPACE</div>

        <nav className="sidebar-nav">
          <a href="#progress" className="side-link">
            <ChartNoAxesCombined size={19} /> My Progress
          </a>
          <a href="#achievements" className="side-link">
            <Trophy size={19} /> Achievements
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <span className="promo-icon"><Sparkles size={19} /></span>
            <strong>Keep growing.</strong>
            <p>প্রতিদিন একটু একটু করে এগিয়ে যাও।</p>
            <a href="#classes">Explore learning <ArrowUpRight size={15} /></a>
          </div>
          <div className="sidebar-footer">
            <span className="footer-avatar">E</span>
            <span><strong>EduNova</strong><small>Learning platform</small></span>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main-area" id="home">

        {/* TOPBAR */}
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className="breadcrumb">
            <span>Workspace</span><ChevronRight size={14} /><strong>Overview</strong>
          </div>

          <div className="topbar-actions">
            <label className="top-search">
              <Search size={17} />
              <input placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </label>
            <button className="notification-button" aria-label="Notifications">
              <Bell size={19} /><i />
            </button>
            <button className="top-avatar" aria-label="Profile">S</button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="page-content">

          {/* WELCOME */}
          <section className="welcome-row">
            <div>
              <div className="welcome-eyebrow"><span /> YOUR LEARNING SPACE</div>
              <h1>শেখার নতুন <span>অধ্যায়</span> শুরু হোক।</h1>
              <p>নতুন কিছু শেখো, নিজের দক্ষতা বাড়াও এবং প্রতিদিন এগিয়ে যাও।</p>
            </div>
            <div className="date-chip"><Clock size={15} /> Your journey starts today</div>
          </section>

          {/* HERO */}
          <section className="main-hero">
            <div className="hero-orb orb-one" />
            <div className="hero-orb orb-two" />
            <div className="hero-copy">
              <div className="hero-tag"><Zap size={14} /> SMART LEARNING EXPERIENCE</div>
              <h2>Learn smarter.<br /><span>Achieve more.</span></h2>
              <p>তোমার পড়াশোনার প্রতিটি ধাপ হোক আরও সহজ, সুন্দর এবং গোছানো।</p>
              <a href="#classes" className="hero-button">Explore Classes <ArrowRight size={17} /></a>
              <div className="hero-note"><span /> Built for curious minds</div>
            </div>
            <div className="hero-art">
              <div className="art-ring ring-one" />
              <div className="art-ring ring-two" />
              <div className="art-core"><GraduationCap size={76} strokeWidth={1.2} /></div>
              <div className="art-float float-a"><Atom size={22} /></div>
              <div className="art-float float-b"><Calculator size={22} /></div>
              <div className="art-float float-c"><Brain size={22} /></div>
              <div className="art-caption"><Sparkles size={14} /> Explore your potential</div>
            </div>
            <div className="hero-index">01 / LEARN</div>
          </section>

          {/* STATS */}
          <section className="stats-grid" id="progress">
            <div className="stat-card">
              <span className="stat-symbol blue"><BookOpen size={20} /></span>
              <div><small>Available Classes</small><strong>05</strong></div>
              <span className="stat-trend">6–10</span>
            </div>
            <div className="stat-card">
              <span className="stat-symbol violet"><Layers3 size={20} /></span>
              <div><small>Learning Subjects</small><strong>06+</strong></div>
              <span className="stat-trend">Explore</span>
            </div>
            <div className="stat-card">
              <span className="stat-symbol orange"><Target size={20} /></span>
              <div><small>Quiz Practice</small><strong>MCQ</strong></div>
              <span className="stat-trend">Practice</span>
            </div>
            <div className="stat-card">
              <span className="stat-symbol green"><Trophy size={20} /></span>
              <div><small>Your Goal</small><strong>Grow</strong></div>
              <span className="stat-trend">Daily</span>
            </div>
          </section>

          {/* CLASSES */}
          <section className="content-section" id="classes">
            <div className="section-top">
              <div>
                <span className="section-kicker">CHOOSE YOUR LEVEL</span>
                <h2>Explore Classes<span>.</span></h2>
                <p>নিজের শ্রেণি নির্বাচন করে শেখা শুরু করো।</p>
              </div>
              <span className="section-number">01 — 05</span>
            </div>

            <div className="class-grid">
              {classes.map(item => (
                <button
                  key={item}
                  onClick={() => setSelectedClass(item)}
                  className={`class-card ${selectedClass === item ? 'selected' : ''}`}
                >
                  <span className="class-topline">GRADE / 0{item - 5}</span>
                  <strong>{item}</strong>
                  <span className="class-bottom">Class {item}<ArrowUpRight size={17} /></span>
                  {selectedClass === item && <span className="selected-mark"><Zap size={13} /></span>}
                </button>
              ))}
            </div>
            <div className="selection-info">
              <span className="selection-dot" />
              Currently exploring <strong>Class {selectedClass}</strong>
            </div>
          </section>

          {/* SUBJECTS */}
          <section className="content-section" id="subjects">
            <div className="section-top">
              <div>
                <span className="section-kicker">DISCOVER KNOWLEDGE</span>
                <h2>Explore Subjects<span>.</span></h2>
                <p>প্রতিটি বিষয়ে নিজের ভিত্তি আরও শক্ত করো।</p>
              </div>
              <label className="subject-search">
                <Search size={17} />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Find a subject..."
                />
              </label>
            </div>

            <div className="subject-grid">
              {filteredSubjects.map(subject => {
                const Icon = subject.icon
                return (
                  <button className="subject-card" key={subject.name}>
                    <span className={`subject-symbol ${subject.color}`}><Icon size={23} /></span>
                    <span className="subject-text"><strong>{subject.name}</strong><small>{subject.bn}</small></span>
                    <ArrowUpRight className="subject-link" size={18} />
                  </button>
                )
              })}
            </div>
            {filteredSubjects.length === 0 && <p className="no-results">কোনো Subject পাওয়া যায়নি।</p>}
          </section>

          {/* LEARNING */}
          <section className="learning-banner" id="learning">
            <div className="learning-icon"><Play size={24} fill="currentColor" /></div>
            <div>
              <span className="section-kicker">LEARN AT YOUR OWN PACE</span>
              <h2>Knowledge starts with one lesson.</h2>
              <p>ভিডিও লেসন, অনুশীলন এবং কুইজের মাধ্যমে নিজের শেখার যাত্রা এগিয়ে নাও।</p>
            </div>
            <a href="#quiz">Discover learning <ArrowUpRight size={17} /></a>
          </section>

          {/* QUIZ */}
          <section className="quiz-section" id="quiz">
            <div className="quiz-copy">
              <span className="section-kicker">TEST YOUR KNOWLEDGE</span>
              <h2>Ready for a little <span>challenge?</span></h2>
              <p>নিয়মিত MCQ অনুশীলনের মাধ্যমে নিজের প্রস্তুতি যাচাই করো।</p>
              <a href="#classes" className="quiz-button">Explore Quiz <ArrowRight size={16} /></a>
            </div>
            <div className="quiz-visual">
              <div className="quiz-circle"><ClipboardCheck size={48} /></div>
              <span className="quiz-mini mini-one"><Target size={17} /> Practice</span>
              <span className="quiz-mini mini-two"><Trophy size={17} /> Improve</span>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="page-footer">
            <a href="#" className="footer-logo"><GraduationCap size={20} /> EduNova</a>
            <span>Learn Today. Lead Tomorrow.</span>
            <span>© 2026 EduNova</span>
          </footer>
        </div>
      </main>

      {menuOpen && <button className="sidebar-overlay" onClick={() => setMenuOpen(false)} aria-label="Close menu" />}
    </div>
  )
}

export default App
