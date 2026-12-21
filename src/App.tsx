
import { useEffect, useState } from 'react'
import {
  GraduationCap, LayoutDashboard, BookOpen, Library,
  ClipboardCheck, Trophy, Bell, Search, Menu, X,
  ArrowRight, Play, Sparkles, Atom, Calculator,
  FlaskConical, Brain, Globe, ChevronRight, Zap,
  Target, Clock, ChartNoAxesCombined, Layers3,
  BookMarked, Settings, User, LogOut, Sun, Moon,
  Palette, ShieldCheck, Users, Video, Megaphone,
  BarChart3, Bookmark, CalendarDays, ChevronDown
} from 'lucide-react'

type Theme = 'light' | 'dark' | 'purple' | 'emerald'
type Language = 'bn' | 'en'
type Portal = 'student' | 'teacher' | 'admin'

const subjects = [
  { name: 'বাংলা ১ম পত্র', en: 'Bangla 1st Paper', icon: BookOpen, classGroup: 'all' },
  { name: 'বাংলা ২য় পত্র', en: 'Bangla 2nd Paper', icon: BookMarked, classGroup: 'all' },
  { name: 'English 1st Paper', en: 'English 1st Paper', icon: Globe, classGroup: 'all' },
  { name: 'English 2nd Paper', en: 'English 2nd Paper', icon: Library, classGroup: 'all' },
  { name: 'গণিত', en: 'Mathematics', icon: Calculator, classGroup: 'all' },
  { name: 'উচ্চতর গণিত', en: 'Higher Mathematics', icon: ChartNoAxesCombined, classGroup: '9-10' },
  { name: 'পদার্থবিজ্ঞান', en: 'Physics', icon: Atom, classGroup: '9-10' },
  { name: 'রসায়ন', en: 'Chemistry', icon: FlaskConical, classGroup: '9-10' },
  { name: 'জীববিজ্ঞান', en: 'Biology', icon: Brain, classGroup: '9-10' },
  { name: 'তথ্য ও যোগাযোগ প্রযুক্তি', en: 'ICT', icon: Layers3, classGroup: 'all' },
]

const navItems = [
  { id: 'overview', label: 'ড্যাশবোর্ড', en: 'Overview', icon: LayoutDashboard },
  { id: 'classes', label: 'আমার ক্লাস', en: 'My Classes', icon: GraduationCap },
  { id: 'subjects', label: 'বিষয়সমূহ', en: 'Subjects', icon: BookOpen },
  { id: 'lessons', label: 'ভিডিও লেসন', en: 'Video Lessons', icon: Video },
  { id: 'quiz', label: 'অনলাইন কুইজ', en: 'Online Quiz', icon: ClipboardCheck },
  { id: 'questions', label: 'প্রশ্নব্যাংক', en: 'Question Bank', icon: Library },
  { id: 'progress', label: 'আমার অগ্রগতি', en: 'My Progress', icon: BarChart3 },
  { id: 'achievements', label: 'অর্জনসমূহ', en: 'Achievements', icon: Trophy },
]

const adminItems = [
  { id: 'admin', label: 'Admin Dashboard', icon: ShieldCheck },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'content', label: 'Content Manager', icon: BookMarked },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'results', label: 'Results & Reports', icon: BarChart3 },
]

function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    (localStorage.getItem('edunova-theme') as Theme) || 'dark'
  )
  const [language, setLanguage] = useState<Language>('bn')
  const [portal, setPortal] = useState<Portal>('student')
  const [activePage, setActivePage] = useState('overview')
  const [selectedClass, setSelectedClass] = useState(10)
  const [search, setSearch] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('edunova-theme', theme)
  }, [theme])

  const bn = language === 'bn'
  const changePage = (page: string) => {
    setActivePage(page)
    setSidebarOpen(false)
    setProfileOpen(false)
    setNotificationsOpen(false)
  }

  const filteredSubjects = subjects.filter(subject => {
    const matchesSearch = `${subject.name} ${subject.en}`
      .toLowerCase().includes(search.toLowerCase())
    const matchesClass =
      subject.classGroup === 'all' ||
      (subject.classGroup === '9-10' && selectedClass >= 9)
    return matchesSearch && matchesClass
  })

  const pageTitle =
    [...navItems, ...adminItems].find(item => item.id === activePage)

  return (
    <div className="app-shell" data-theme={theme}>
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`app-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><GraduationCap size={25} /></div>
          <div>
            <h2>EduNova</h2>
            <span>Learn Today. Lead Tomorrow.</span>
          </div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-profile">
          <div className="avatar">A</div>
          <div className="profile-info">
            <strong>Aditta</strong>
            <span>{bn ? 'দশম শ্রেণি' : 'Class 10 Student'}</span>
          </div>
          <span className="online-dot" />
        </div>

        <div className="sidebar-label">{bn ? 'লার্নিং স্পেস' : 'LEARNING SPACE'}</div>
        <nav className="sidebar-nav">
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                onClick={() => changePage(item.id)}
              >
                <Icon size={19} />
                <span>{bn ? item.label : item.en}</span>
                {item.id === 'quiz' && <span className="nav-badge">New</span>}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-label">{bn ? 'ম্যানেজমেন্ট' : 'MANAGEMENT'}</div>
        <nav className="sidebar-nav">
          <button className={`nav-item ${activePage === 'settings' ? 'active' : ''}`}
            onClick={() => changePage('settings')}>
            <Settings size={19} /><span>{bn ? 'সেটিংস' : 'Settings'}</span>
          </button>
          {portal !== 'student' && (
            <>
              {adminItems.map(item => {
                const Icon = item.icon
                return (
                  <button key={item.id}
                    className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                    onClick={() => changePage(item.id)}>
                    <Icon size={19} /><span>{item.label}</span>
                  </button>
                )
              })}
            </>
          )}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <Sparkles size={22} />
            <strong>{bn ? 'শেখার নতুন যাত্রা!' : 'Keep Learning!'}</strong>
            <p>{bn ? 'প্রতিদিন একটু একটু করে এগিয়ে যাও।' : 'Small steps make big progress.'}</p>
          </div>
          <span>© 2026 EduNova</span>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(true)}>
              <Menu size={21} />
            </button>
            <div className="breadcrumb">
              <span>EduNova</span><ChevronRight size={15} />
              <strong>{pageTitle?.label || (bn ? 'ড্যাশবোর্ড' : 'Dashboard')}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <Search size={17} />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder={bn ? 'বিষয় খুঁজুন...' : 'Search subjects...'} />
              <kbd>⌘ K</kbd>
            </div>

            <button className="icon-button notification-button"
              onClick={() => setNotificationsOpen(!notificationsOpen)}>
              <Bell size={20} /><span className="notification-dot" />
            </button>

            <button className="profile-trigger" onClick={() => setProfileOpen(!profileOpen)}>
              <div className="avatar small">A</div>
              <span>Aditta</span><ChevronDown size={15} />
            </button>
          </div>

          {notificationsOpen && (
            <div className="dropdown-panel notification-panel">
              <h3>{bn ? 'নোটিফিকেশন' : 'Notifications'}</h3>
              <p><Video size={16} /> {bn ? 'নতুন ভিডিও লেসন যুক্ত হয়েছে।' : 'A new video lesson is available.'}</p>
              <p><ClipboardCheck size={16} /> {bn ? 'নতুন কুইজ তোমার জন্য অপেক্ষা করছে।' : 'A new quiz is waiting for you.'}</p>
            </div>
          )}

          {profileOpen && (
            <div className="dropdown-panel profile-panel">
              <button onClick={() => changePage('profile')}><User size={17} /> Profile</button>
              <button onClick={() => changePage('settings')}><Settings size={17} /> Settings</button>
              <button onClick={() => setProfileOpen(false)}><LogOut size={17} /> Sign out</button>
            </div>
          )}
        </header>

        <div className="page-content">
          {activePage === 'overview' && (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow"><Sparkles size={15} /> {bn ? 'তোমার লার্নিং স্পেসে স্বাগতম' : 'WELCOME TO YOUR LEARNING SPACE'}</div>
                  <h1>{bn ? 'শেখার যাত্রা শুরু হোক আজ থেকেই!' : 'Your learning journey starts today!'}</h1>
                  <p>{bn ? 'নতুন কিছু শেখো, নিজের দক্ষতা বাড়াও এবং লক্ষ্যের দিকে এগিয়ে যাও।' : 'Learn something new, build your skills and move towards your goals.'}</p>
                </div>
              </section>

              <section className="hero-banner">
                <div className="hero-content">
                  <span className="hero-tag"><Zap size={14} /> YOUR FUTURE STARTS HERE</span>
                  <h2>{bn ? 'নিজের সম্ভাবনাকে' : 'Unlock Your'}<br />
                    <span>{bn ? 'আবিষ্কার করো!' : 'Potential!'}</span>
                  </h2>
                  <p>{bn ? 'ক্লাস, ভিডিও লেসন ও কুইজের মাধ্যমে নিজের শেখার অভিজ্ঞতাকে আরও উন্নত করো।' : 'Explore classes, video lessons and quizzes to improve your learning.'}</p>
                  <button className="primary-button" onClick={() => changePage('classes')}>
                    {bn ? 'ক্লাস দেখো' : 'Explore Classes'} <ArrowRight size={17} />
                  </button>
                </div>
                <div className="hero-art"><GraduationCap size={115} strokeWidth={1.2} /></div>
                <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
              </section>

              <section className="stats-grid">
                {[
                  { label: bn ? 'সম্পন্ন কুইজ' : 'Completed Quizzes', value: '24', icon: ClipboardCheck, change: '+12%' },
                  { label: bn ? 'মোট প্রশ্ন' : 'Total Questions', value: '480', icon: Brain, change: '+8%' },
                  { label: bn ? 'শেখার সময়' : 'Learning Hours', value: '36h', icon: Clock, change: '+15%' },
                  { label: bn ? 'অর্জন' : 'Achievements', value: '08', icon: Trophy, change: '+2' },
                ].map(stat => {
                  const Icon = stat.icon
                  return (
                    <div className="stat-card" key={stat.label}>
                      <div className="stat-top"><span><Icon size={20} /></span><small>{stat.change}</small></div>
                      <h3>{stat.value}</h3><p>{stat.label}</p>
                    </div>
                  )
                })}
              </section>

              <section className="section-block">
                <div className="section-heading">
                  <div><span className="eyebrow">LEARNING PATH</span><h2>{bn ? 'তোমার ক্লাস নির্বাচন করো' : 'Choose Your Class'}</h2></div>
                  <button className="text-button" onClick={() => changePage('classes')}>{bn ? 'সব ক্লাস' : 'All Classes'} <ArrowRight size={16} /></button>
                </div>
                <div className="class-grid">
                  {[6, 7, 8, 9, 10].map(classNo => (
                    <button key={classNo}
                      className={`class-card ${selectedClass === classNo ? 'selected' : ''}`}
                      onClick={() => setSelectedClass(classNo)}>
                      <span className="class-number">{classNo}</span>
                      <span>{bn ? 'শ্রেণি' : 'Class'} {classNo}</span>
                      <ChevronRight size={18} />
                    </button>
                  ))}
                </div>
              </section>

              <section className="section-block">
                <div className="section-heading">
                  <div><span className="eyebrow">YOUR CURRICULUM</span><h2>{bn ? 'জনপ্রিয় বিষয়সমূহ' : 'Explore Subjects'}</h2></div>
                  <button className="text-button" onClick={() => changePage('subjects')}>{bn ? 'সব বিষয়' : 'All Subjects'} <ArrowRight size={16} /></button>
                </div>
                <div className="subject-grid">
                  {filteredSubjects.slice(0, 6).map(subject => {
                    const Icon = subject.icon
                    return (
                      <button className="subject-card" key={subject.en} onClick={() => changePage('lessons')}>
                        <span className="subject-icon"><Icon size={23} /></span>
                        <strong>{bn ? subject.name : subject.en}</strong>
                        <span className="subject-meta">{bn ? `শ্রেণি ${selectedClass}` : `Class ${selectedClass}`}</span>
                        <ArrowRight size={17} className="subject-arrow" />
                      </button>
                    )
                  })}
                </div>
              </section>

              <section className="feature-row">
                <div className="feature-card learning-card">
                  <div><span className="eyebrow">KEEP GOING</span><h2>{bn ? 'শেখা চালিয়ে যাও' : 'Continue Learning'}</h2>
                    <p>{bn ? 'তোমার পরবর্তী লেসনটি সম্পন্ন করো।' : 'Complete your next lesson.'}</p>
                    <button className="primary-button" onClick={() => changePage('lessons')}><Play size={16} /> {bn ? 'শুরু করো' : 'Continue'}</button>
                  </div><BookOpen size={75} />
                </div>
                <div className="feature-card quiz-card">
                  <div><span className="eyebrow">TEST YOURSELF</span><h2>{bn ? 'নিজেকে যাচাই করো' : 'Challenge Yourself'}</h2>
                    <p>{bn ? 'কুইজ দিয়ে নিজের প্রস্তুতি যাচাই করো।' : 'Test your knowledge with quizzes.'}</p>
                    <button className="secondary-button" onClick={() => changePage('quiz')}>{bn ? 'কুইজ শুরু' : 'Start Quiz'} <ArrowRight size={16} /></button>
                  </div><Target size={75} />
                </div>
              </section>
            </>
          )}

          {activePage === 'classes' && (
            <section className="section-block">
              <div className="section-heading"><div><span className="eyebrow">LEARNING PATH</span><h2>{bn ? 'তোমার ক্লাস' : 'Your Classes'}</h2></div></div>
              <div className="class-grid">
                {[6, 7, 8, 9, 10].map(n => <button key={n} className={`class-card ${selectedClass === n ? 'selected' : ''}`} onClick={() => setSelectedClass(n)}><span className="class-number">{n}</span><span>Class {n}</span><ChevronRight size={18} /></button>)}
              </div>
              <h2>{bn ? `শ্রেণি ${selectedClass} এর বিষয়সমূহ` : `Class ${selectedClass} Subjects`}</h2>
              <div className="subject-grid">{filteredSubjects.map(s => { const Icon = s.icon; return <button className="subject-card" key={s.en} onClick={() => changePage('lessons')}><span className="subject-icon"><Icon size={23} /></span><strong>{bn ? s.name : s.en}</strong><ArrowRight size={17} /></button> })}</div>
            </section>
          )}

          {activePage === 'subjects' && (
            <section className="section-block"><div className="section-heading"><div><span className="eyebrow">CURRICULUM</span><h2>{bn ? 'সকল বিষয়' : 'All Subjects'}</h2></div></div><div className="subject-grid">{filteredSubjects.map(s => { const Icon = s.icon; return <button className="subject-card" key={s.en} onClick={() => changePage('lessons')}><span className="subject-icon"><Icon size={23} /></span><strong>{bn ? s.name : s.en}</strong><ArrowRight size={17} /></button> })}</div></section>
          )}

          {activePage === 'settings' && (
            <section className="section-block">
              <span className="eyebrow">PERSONALIZATION</span><h2>{bn ? 'সেটিংস' : 'Settings'}</h2>
              <div className="settings-card"><h3><Palette size={19} /> {bn ? 'থিম পরিবর্তন' : 'Choose Theme'}</h3><div className="theme-options">{(['light', 'dark', 'purple', 'emerald'] as Theme[]).map(t => <button key={t} className={`theme-option ${theme === t ? 'selected' : ''}`} onClick={() => setTheme(t)}>{t === 'light' ? <Sun /> : t === 'dark' ? <Moon /> : <Palette />}{t[0].toUpperCase() + t.slice(1)}</button>)}</div></div>
              <div className="settings-card"><h3><Globe size={19} /> Language / ভাষা</h3><div className="theme-options"><button className={`theme-option ${language === 'bn' ? 'selected' : ''}`} onClick={() => setLanguage('bn')}>বাংলা</button><button className={`theme-option ${language === 'en' ? 'selected' : ''}`} onClick={() => setLanguage('en')}>English</button></div></div>
              <div className="settings-card"><h3><ShieldCheck size={19} /> Portal Preview</h3><div className="theme-options">{(['student', 'teacher', 'admin'] as Portal[]).map(p => <button key={p} className={`theme-option ${portal === p ? 'selected' : ''}`} onClick={() => { setPortal(p); changePage('overview') }}>{p}</button>)}</div><p className="settings-note">Demo preview only. Real role permissions must be enforced by Supabase Auth and RLS.</p></div>
            </section>
          )}

          {activePage === 'profile' && (
            <section className="section-block"><span className="eyebrow">ACCOUNT</span><h2>{bn ? 'আমার প্রোফাইল' : 'My Profile'}</h2><div className="settings-card"><div className="avatar">A</div><h3>Aditta</h3><p>Class 10 Student</p><p>Profile editing and avatar upload will be connected to Supabase in the backend phase.</p></div></section>
          )}

          {['lessons', 'quiz', 'questions', 'progress', 'achievements', 'admin', 'students', 'content', 'announcements', 'results'].includes(activePage) && (
            <section className="section-block">
              <span className="eyebrow">EDUNOVA WORKSPACE</span>
              <h2>{pageTitle?.label || activePage}</h2>
              <div className="settings-card">
                <Sparkles size={28} /><h3>{bn ? 'এই অংশটি প্রস্তুত করা হচ্ছে' : 'Coming in the next development phase'}</h3>
                <p>{bn ? 'এই পেজের পূর্ণ ফিচার পরবর্তী ধাপে যুক্ত হবে।' : 'The complete functionality for this section will be added in the next phase.'}</p>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
