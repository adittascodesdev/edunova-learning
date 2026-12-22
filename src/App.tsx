import AuthScreen from "./components/AuthScreen";
import { useAuth } from "./lib/AuthContext";
import { useEffect, useMemo, useState } from 'react'
import {
  GraduationCap, LayoutDashboard, BookOpen, Library,
  ClipboardCheck, Trophy, Bell, Search, Menu, X,
  ArrowRight, Play, Sparkles, Atom, Calculator,
  FlaskConical, Brain, Globe, ChevronRight, Zap,
  Target, Clock, ChartNoAxesCombined, Layers3,
  BookMarked, Settings, User, LogOut, Sun, Moon,
  Palette, ShieldCheck, Users, Video, Megaphone,
  BarChart3, Bookmark, CalendarDays, ChevronDown,
  Home, CircleHelp, FileText, MessageCircle,
  TrendingUp, Star, CheckCircle2, CirclePlay,
  GraduationCap as Cap, PanelLeftClose, ExternalLink,
  Plus, Filter, MoreHorizontal, Flame, Award,
  BellRing, Languages, LockKeyhole, Database,
  Activity, BookCheck, MonitorPlay, CircleUserRound
} from 'lucide-react'

import { testSupabaseConnection } from "./testConnection";

type Theme = 'light' | 'dark' | 'purple' | 'emerald'
type Language = 'bn' | 'en'
type Portal = 'student' | 'teacher' | 'admin'

type Page =
  | 'overview' | 'classes' | 'subjects' | 'lessons'
  | 'quiz' | 'questions' | 'progress' | 'achievements'
  | 'bookmarks' | 'calendar' | 'profile' | 'settings'
  | 'admin' | 'students' | 'content' | 'announcements'
  | 'results' | 'teachers'

const subjects = [
  { name: 'বাংলা ১ম পত্র', en: 'Bangla 1st Paper', icon: BookOpen, group: 'all', color: 'blue' },
  { name: 'বাংলা ২য় পত্র', en: 'Bangla 2nd Paper', icon: BookMarked, group: 'all', color: 'purple' },
  { name: 'English 1st Paper', en: 'English 1st Paper', icon: Globe, group: 'all', color: 'green' },
  { name: 'English 2nd Paper', en: 'English 2nd Paper', icon: FileText, group: 'all', color: 'orange' },
  { name: 'গণিত', en: 'Mathematics', icon: Calculator, group: 'all', color: 'blue' },
  { name: 'উচ্চতর গণিত', en: 'Higher Mathematics', icon: ChartNoAxesCombined, group: '9-10', color: 'purple' },
  { name: 'পদার্থবিজ্ঞান', en: 'Physics', icon: Atom, group: '9-10', color: 'green' },
  { name: 'রসায়ন', en: 'Chemistry', icon: FlaskConical, group: '9-10', color: 'orange' },
  { name: 'জীববিজ্ঞান', en: 'Biology', icon: Brain, group: '9-10', color: 'pink' },
  { name: 'তথ্য ও যোগাযোগ প্রযুক্তি', en: 'ICT', icon: Layers3, group: 'all', color: 'blue' },
  { name: 'বাংলাদেশ ও বিশ্বপরিচয়', en: 'Bangladesh & Global Studies', icon: Globe, group: 'all', color: 'green' },
]

const studentNav = [
  { id: 'overview', bn: 'ড্যাশবোর্ড', en: 'Overview', icon: LayoutDashboard },
  { id: 'classes', bn: 'আমার ক্লাস', en: 'My Classes', icon: GraduationCap },
  { id: 'subjects', bn: 'বিষয়সমূহ', en: 'Subjects', icon: BookOpen },
  { id: 'lessons', bn: 'ভিডিও লেসন', en: 'Video Lessons', icon: Video },
  { id: 'quiz', bn: 'অনলাইন কুইজ', en: 'Online Quiz', icon: ClipboardCheck },
  { id: 'questions', bn: 'প্রশ্নব্যাংক', en: 'Question Bank', icon: Library },
  { id: 'progress', bn: 'লার্নিং অ্যানালিটিক্স', en: 'Learning Analytics', icon: BarChart3 },
  { id: 'achievements', bn: 'অর্জনসমূহ', en: 'Achievements', icon: Trophy },
]

const adminNav = [
  { id: 'admin', label: 'Admin Dashboard', icon: ShieldCheck },
  { id: 'students', label: 'Student Management', icon: Users },
  { id: 'teachers', label: 'Teacher Management', icon: GraduationCap },
  { id: 'content', label: 'Content Manager', icon: Database },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'results', label: 'Results & Reports', icon: ChartNoAxesCombined },
]

const themeNames: Theme[] = ['light', 'dark', 'purple', 'emerald']

const initialTheme = (): Theme => {
  const saved = localStorage.getItem('edunova-theme')
  return themeNames.includes(saved as Theme) ? saved as Theme : 'dark'
}

function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [language, setLanguage] = useState<Language>(() =>
    localStorage.getItem('edunova-language') === 'en' ? 'en' : 'bn'
  )
  const {
  user,
  loading: authLoading,
  role,
  roleLoading,
  signOut,
} = useAuth();
  const [portal, setPortal] = useState<Portal>('student')
  const [page, setPage] = useState<Page>('overview')
  const [selectedClass, setSelectedClass] = useState(10)
  const [search, setSearch] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [showAllSubjects, setShowAllSubjects] = useState(false)
  const [bookmarked, setBookmarked] = useState<string[]>([
    'Physics Chapter 1'
  ])

  const bn = language === 'bn'

  useEffect(() => {
    localStorage.setItem('edunova-theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('edunova-language', language)
  }, [language])

  // Supabase connection test
  useEffect(() => {
    testSupabaseConnection()
  }, [])



  const t = (bnText: string, enText: string) => bn ? bnText : enText

  const visibleSubjects = useMemo(() => {
    return subjects.filter(subject => {
      const matchesClass =
        subject.group === 'all' ||
        (subject.group === '9-10' && selectedClass >= 9)
      const matchesSearch =
        `${subject.name} ${subject.en}`.toLowerCase()
          .includes(search.toLowerCase())
      return matchesClass && matchesSearch
    })
  }, [selectedClass, search])

  const go = (next: string) => {
    setPage(next as Page)
    setSidebarOpen(false)
    setProfileOpen(false)
    setNotificationsOpen(false)
  }

  const currentTitle =
    [...studentNav.map(x => ({ id: x.id, label: bn ? x.bn : x.en })),
      ...adminNav.map(x => ({ id: x.id, label: x.label })),
      { id: 'settings', label: t('সেটিংস', 'Settings') },
      { id: 'profile', label: t('আমার প্রোফাইল', 'My Profile') },
      { id: 'bookmarks', label: t('সংরক্ষিত লেসন', 'Bookmarks') },
      { id: 'calendar', label: t('স্টাডি ক্যালেন্ডার', 'Study Calendar') },
    ].find(x => x.id === page)?.label || 'EduNova'

  const toggleBookmark = (name: string) => {
    setBookmarked(old =>
      old.includes(name) ? old.filter(x => x !== name) : [...old, name]
    )
  }

  return (
    <div className="app-shell" data-theme={theme}>
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`app-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><GraduationCap size={25} /></div>
          <div className="brand-text">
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
            <strong>Student Account</strong>
            <span>{t('দশম শ্রেণি', 'Class 10 Student')}</span>
          </div>
          <span className="online-dot" />
        </div>

        <div className="sidebar-label">{t('লার্নিং স্পেস', 'LEARNING SPACE')}</div>
        <nav className="sidebar-nav">
          {studentNav.map(item => {
            const Icon = item.icon
            return (
              <button key={item.id}
                className={`nav-item ${page === item.id ? 'active' : ''}`}
                onClick={() => go(item.id)}>
                <Icon size={19} />
                <span>{bn ? item.bn : item.en}</span>
                {item.id === 'quiz' && <span className="nav-badge">NEW</span>}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-label">{t('পার্সোনাল স্পেস', 'PERSONAL SPACE')}</div>
        <nav className="sidebar-nav">
          <button className={`nav-item ${page === 'bookmarks' ? 'active' : ''}`}
            onClick={() => go('bookmarks')}>
            <Bookmark size={19} /><span>{t('সংরক্ষিত লেসন', 'Bookmarks')}</span>
          </button>
          <button className={`nav-item ${page === 'calendar' ? 'active' : ''}`}
            onClick={() => go('calendar')}>
            <CalendarDays size={19} /><span>{t('স্টাডি ক্যালেন্ডার', 'Study Calendar')}</span>
          </button>
          <button className={`nav-item ${page === 'settings' ? 'active' : ''}`}
            onClick={() => go('settings')}>
            <Settings size={19} /><span>{t('সেটিংস', 'Settings')}</span>
          </button>
        </nav>

        {portal !== 'student' && (
          <>
            <div className="sidebar-label">MANAGEMENT PORTAL</div>
            <nav className="sidebar-nav">
              {adminNav.map(item => {
                const Icon = item.icon
                return (
                  <button key={item.id}
                    className={`nav-item ${page === item.id ? 'active' : ''}`}
                    onClick={() => go(item.id)}>
                    <Icon size={19} /><span>{item.label}</span>
                  </button>
                )
              })}
            </nav>
          </>
        )}

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <Sparkles size={22} />
            <strong>{t('প্রতিদিন এগিয়ে যাও!', 'Keep Growing!')}</strong>
            <p>{t('আজকের শেখা আগামী দিনের শক্তি।', 'Your learning builds your future.')}</p>
          </div>
          <span>© 2026 EduNova · v2.0</span>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu"
              onClick={() => setSidebarOpen(true)}>
              <Menu size={21} />
            </button>
            <div className="breadcrumb">
              <span>EduNova</span><ChevronRight size={15} />
              <strong>{currentTitle}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <Search size={17} />
              <input value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={t('বিষয় খুঁজুন...', 'Search anything...')} />
              <kbd>⌘ K</kbd>
            </div>

            <button className="icon-button language-button"
              onClick={() => setLanguage(bn ? 'en' : 'bn')}
              title="Change language">
              <Languages size={19} />
              <span>{bn ? 'EN' : 'বাং'}</span>
            </button>

            <button className="icon-button notification-button"
              onClick={() => setNotificationsOpen(!notificationsOpen)}>
              <Bell size={20} /><span className="notification-dot" />
            </button>

            <button className="profile-trigger"
              onClick={() => setProfileOpen(!profileOpen)}>
              <div className="avatar small">A</div>
              <span>Student</span><ChevronDown size={15} />
            </button>
          </div>

          {notificationsOpen && (
            <div className="dropdown-panel notification-panel">
              <h3>{t('নোটিফিকেশন', 'Notifications')}</h3>
              <p><Video size={16} /> {t('নতুন ভিডিও লেসন যুক্ত হয়েছে।', 'A new video lesson is available.')}</p>
              <p><ClipboardCheck size={16} /> {t('নতুন কুইজ প্রকাশিত হয়েছে।', 'A new quiz has been published.')}</p>
              <p><Megaphone size={16} /> {t('নতুন ঘোষণা দেখুন।', 'Check the latest announcement.')}</p>
            </div>
          )}

          {profileOpen && (
            <div className="dropdown-panel profile-panel">
              <button onClick={() => go('profile')}><User size={17} /> Profile</button>
              <button onClick={() => go('settings')}><Settings size={17} /> Settings</button>
              <button onClick={() => setProfileOpen(false)}><LogOut size={17} /> Sign out</button>
            </div>
          )}
        </header>

        <div className="page-content">
          {page === 'overview' && (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow"><Sparkles size={15} /> {t('তোমার লার্নিং স্পেসে স্বাগতম', 'YOUR LEARNING SPACE')}</div>
                  <h1>{t('শেখার যাত্রা শুরু হোক আজ থেকেই!', 'Your learning journey starts today!')}</h1>
                  <p>{t('নতুন কিছু শেখো, দক্ষতা বাড়াও এবং নিজের লক্ষ্যের দিকে এগিয়ে যাও।', 'Learn something new, build your skills and move towards your goals.')}</p>
                </div>
                <div className="welcome-date"><CalendarDays size={17} /> {t('আজকের শেখা', "TODAY'S LEARNING")}</div>
              </section>

              <section className="hero-banner">
                <div className="hero-content">
                  <span className="hero-tag"><Zap size={14} /> YOUR FUTURE STARTS HERE</span>
                  <h2>{t('নিজের সম্ভাবনাকে', 'Unlock Your')}<br />
                    <span>{t('আবিষ্কার করো!', 'Potential!')}</span>
                  </h2>
                  <p>{t('ক্লাস, ভিডিও লেসন ও কুইজের মাধ্যমে নিজের শেখার অভিজ্ঞতাকে আরও উন্নত করো।', 'Explore classes, video lessons and quizzes to improve your learning.')}</p>
                  <button className="primary-button" onClick={() => go('classes')}>
                    {t('ক্লাস দেখো', 'Explore Classes')} <ArrowRight size={17} />
                  </button>
                </div>
                <div className="hero-art">
                  <div className="hero-art-circle"><GraduationCap size={110} strokeWidth={1.2} /></div>
                  <div className="floating-chip chip-one"><Sparkles size={16} /> Smart Learning</div>
                  <div className="floating-chip chip-two"><Trophy size={16} /> Keep Growing</div>
                </div>
                <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
              </section>

              <section className="stats-grid">
                {[
                  { label: t('সম্পন্ন কুইজ', 'Completed Quizzes'), value: '24', icon: ClipboardCheck, change: '+12%' },
                  { label: t('মোট প্রশ্ন', 'Questions Practiced'), value: '480', icon: Brain, change: '+8%' },
                  { label: t('শেখার সময়', 'Learning Hours'), value: '36h', icon: Clock, change: '+15%' },
                  { label: t('অর্জন', 'Achievements'), value: '08', icon: Trophy, change: '+2' },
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
                  <div><span className="eyebrow">YOUR LEARNING PATH</span><h2>{t('তোমার ক্লাস নির্বাচন করো', 'Choose Your Class')}</h2></div>
                  <button className="text-button" onClick={() => go('classes')}>{t('সব ক্লাস', 'All Classes')} <ArrowRight size={16} /></button>
                </div>
                <div className="class-grid">
                  {[6, 7, 8, 9, 10].map(n => (
                    <button key={n}
                      className={`class-card ${selectedClass === n ? 'selected' : ''}`}
                      onClick={() => setSelectedClass(n)}>
                      <span className="class-number">{n}</span>
                      <span>{t('শ্রেণি', 'Class')} {n}</span>
                      <ChevronRight size={18} />
                    </button>
                  ))}
                </div>
              </section>

              <section className="section-block">
                <div className="section-heading">
                  <div><span className="eyebrow">YOUR CURRICULUM</span><h2>{t('জনপ্রিয় বিষয়সমূহ', 'Explore Subjects')}</h2></div>
                  <button className="text-button" onClick={() => go('subjects')}>{t('সব বিষয়', 'All Subjects')} <ArrowRight size={16} /></button>
                </div>
                <div className="subject-grid">
                  {visibleSubjects.slice(0, 6).map(subject => {
                    const Icon = subject.icon
                    return (
                      <button className="subject-card" key={subject.en}
                        onClick={() => go('lessons')}>
                        <span className={`subject-icon ${subject.color}`}><Icon size={23} /></span>
                        <strong>{bn ? subject.name : subject.en}</strong>
                        <span className="subject-meta">{t('শ্রেণি', 'Class')} {selectedClass}</span>
                        <ArrowRight size={17} className="subject-arrow" />
                      </button>
                    )
                  })}
                </div>
              </section>

              <section className="feature-row">
                <div className="feature-card learning-card">
                  <div><span className="eyebrow">KEEP GOING</span><h2>{t('শেখা চালিয়ে যাও', 'Continue Learning')}</h2>
                    <p>{t('তোমার পরবর্তী লেসনটি সম্পন্ন করো।', 'Complete your next lesson.')}</p>
                    <button className="primary-button" onClick={() => go('lessons')}><Play size={16} /> {t('শুরু করো', 'Continue')}</button>
                  </div><BookOpen size={75} />
                </div>
                <div className="feature-card quiz-card">
                  <div><span className="eyebrow">TEST YOURSELF</span><h2>{t('নিজেকে যাচাই করো', 'Challenge Yourself')}</h2>
                    <p>{t('কুইজ দিয়ে নিজের প্রস্তুতি যাচাই করো।', 'Test your knowledge with quizzes.')}</p>
                    <button className="secondary-button" onClick={() => go('quiz')}>{t('কুইজ শুরু', 'Start Quiz')} <ArrowRight size={16} /></button>
                  </div><Target size={75} />
                </div>
              </section>

              <section className="section-block">
                <div className="section-heading">
                  <div><span className="eyebrow">YOUR ACTIVITY</span><h2>{t('সাপ্তাহিক অগ্রগতি', 'Weekly Activity')}</h2></div>
                  <button className="text-button" onClick={() => go('progress')}>{t('বিস্তারিত', 'View Analytics')} <ArrowRight size={16} /></button>
                </div>
                <div className="activity-card">
                  <div className="activity-summary"><strong>12.5h</strong><span>{t('এই সপ্তাহে শেখার সময়', 'Learning time this week')}</span><small><TrendingUp size={14} /> +18% {t('গত সপ্তাহের তুলনায়', 'vs last week')}</small></div>
                  <div className="activity-bars">
                    {['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
                      <div className="activity-day" key={day}>
                        <div className="activity-track"><span style={{ height: `${[35, 60, 45, 85, 55, 75, 30][i]}%` }} /></div>
                        <small>{day}</small>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}
           {page === 'classes' && (
            <section className="section-block">
              <span className="eyebrow">LEARNING PATH</span>
              <h2>{t('তোমার ক্লাস', 'Your Classes')}</h2>
              <div className="class-grid">
                {[6, 7, 8, 9, 10].map(n => (
                  <button key={n} className={`class-card ${selectedClass === n ? 'selected' : ''}`} onClick={() => setSelectedClass(n)}>
                    <span className="class-number">{n}</span><span>Class {n}</span><ChevronRight size={18} />
                  </button>
                ))}
              </div>
              <h2>{t(`শ্রেণি ${selectedClass} এর বিষয়সমূহ`, `Class ${selectedClass} Subjects`)}</h2>
              <div className="subject-grid">{visibleSubjects.map(s => { const Icon = s.icon; return <button className="subject-card" key={s.en} onClick={() => go('lessons')}><span className={`subject-icon ${s.color}`}><Icon size={23} /></span><strong>{bn ? s.name : s.en}</strong><ArrowRight size={17} /></button> })}</div>
            </section>
          )}

          {page === 'subjects' && (
            <section className="section-block">
              <div className="section-heading"><div><span className="eyebrow">CURRICULUM</span><h2>{t('সকল বিষয়', 'All Subjects')}</h2></div><button className="text-button" onClick={() => setShowAllSubjects(!showAllSubjects)}><Filter size={16} /> {showAllSubjects ? 'Show less' : 'Show all'}</button></div>
              <div className="subject-grid">{(showAllSubjects ? visibleSubjects : visibleSubjects.slice(0, 8)).map(s => { const Icon = s.icon; return <button className="subject-card" key={s.en} onClick={() => go('lessons')}><span className={`subject-icon ${s.color}`}><Icon size={23} /></span><strong>{bn ? s.name : s.en}</strong><ArrowRight size={17} /></button> })}</div>
            </section>
          )}

          {page === 'settings' && (
            <section className="section-block">
              <span className="eyebrow">PERSONALIZATION</span><h2>{t('তোমার সেটিংস', 'Your Settings')}</h2>
              <div className="settings-card">
                <h3><Palette size={19} /> {t('থিম পরিবর্তন', 'Appearance & Theme')}</h3>
                <div className="theme-options">
                  {themeNames.map(item => (
                    <button key={item} className={`theme-option ${theme === item ? 'selected' : ''}`} onClick={() => setTheme(item)}>
                      {item === 'light' ? <Sun /> : item === 'dark' ? <Moon /> : <Palette />}
                      {item[0].toUpperCase() + item.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="settings-card">
                <h3><Languages size={19} /> Language / ভাষা</h3>
                <div className="theme-options">
                  <button className={`theme-option ${bn ? 'selected' : ''}`} onClick={() => setLanguage('bn')}>বাংলা</button>
                  <button className={`theme-option ${!bn ? 'selected' : ''}`} onClick={() => setLanguage('en')}>English</button>
                </div>
              </div>
              <div className="settings-card">
                <h3><ShieldCheck size={19} /> Portal Preview</h3>
                <div className="theme-options">
                  {(['student', 'teacher', 'admin'] as Portal[]).map(p => (
                    <button key={p} className={`theme-option ${portal === p ? 'selected' : ''}`}
                      onClick={() => { setPortal(p); go('overview') }}>{p}</button>
                  ))}
                </div>
                <p className="settings-note">Preview only. Actual access must be verified through Supabase Auth and database RLS policies.</p>
              </div>
            </section>
          )}

          {page === 'profile' && (
            <section className="section-block">
              <span className="eyebrow">ACCOUNT CENTER</span><h2>{t('আমার প্রোফাইল', 'My Profile')}</h2>
              <div className="settings-card profile-detail">
                <div className="avatar large">A</div><h3>Student Account</h3><p>Class 10 · EduNova Student</p>
                <button className="primary-button" onClick={() => go('settings')}><Settings size={16} /> {t('অ্যাকাউন্ট সেটিংস', 'Account Settings')}</button>
                <p className="settings-note">Profile editing, password management and avatar upload will be connected to Supabase.</p>
              </div>
            </section>
          )}

          {page === 'bookmarks' && (
            <section className="section-block">
              <span className="eyebrow">YOUR LIBRARY</span><h2>{t('সংরক্ষিত লেসন', 'Saved Lessons')}</h2>
              {bookmarked.map(item => <div className="settings-card" key={item}><Bookmark size={20} /><strong>{item}</strong><button className="text-button" onClick={() => toggleBookmark(item)}>Remove</button></div>)}
              {bookmarked.length === 0 && <div className="settings-card">No saved lessons yet.</div>}
            </section>
          )}

          {page === 'calendar' && (
            <section className="section-block"><span className="eyebrow">YOUR SCHEDULE</span><h2>{t('স্টাডি ক্যালেন্ডার', 'Study Calendar')}</h2><div className="settings-card"><CalendarDays size={28} /><h3>{t('তোমার পড়াশোনার পরিকল্পনা', 'Your Study Planner')}</h3><p>{t('স্টাডি সেশন ও রিমাইন্ডার ফিচার পরবর্তী ধাপে যুক্ত হবে।', 'Study sessions and reminders will be connected in a future phase.')}</p></div></section>
          )}

          {page === 'lessons' && (
            <section className="section-block">
              <span className="eyebrow">VIDEO LEARNING</span><h2>{t('ভিডিও লেসন', 'Video Lessons')}</h2>
              <div className="settings-card"><MonitorPlay size={30} /><h3>{t('তোমার পরবর্তী লেসন', 'Your Next Lesson')}</h3><p>{t('শ্রেণি', 'Class')} {selectedClass} · {t('বিষয় নির্বাচন করে লেসন দেখা যাবে।', 'Choose a subject to explore lessons.')}</p><button className="primary-button" onClick={() => go('subjects')}><Play size={16} /> {t('বিষয় নির্বাচন', 'Choose Subject')}</button></div>
            </section>
          )}

          {page === 'quiz' && (
            <section className="section-block"><span className="eyebrow">KNOWLEDGE CHECK</span><h2>{t('অনলাইন কুইজ', 'Online Quiz')}</h2><div className="settings-card"><Target size={30} /><h3>{t('নিজেকে যাচাই করো', 'Test Your Knowledge')}</h3><p>{t('ক্লাস ও বিষয়ভিত্তিক কুইজ সিস্টেম পরবর্তী ধাপে যুক্ত হবে।', 'Class-wise timed quizzes and result review will be added next.')}</p></div></section>
          )}

          {page === 'questions' && (
            <section className="section-block"><span className="eyebrow">PRACTICE CENTER</span><h2>{t('প্রশ্নব্যাংক', 'Question Bank')}</h2><div className="settings-card"><BookCheck size={30} /><h3>{t('প্রশ্ন অনুশীলন', 'Practice Questions')}</h3><p>{t('অধ্যায়, বিষয় ও কঠিনতার ভিত্তিতে প্রশ্ন বাছাই করা যাবে।', 'Filter questions by class, subject, chapter and difficulty.')}</p></div></section>
          )}

          {page === 'progress' && (
            <section className="section-block"><span className="eyebrow">LEARNING ANALYTICS</span><h2>{t('আমার অগ্রগতি', 'My Progress')}</h2><div className="stats-grid"><div className="stat-card"><TrendingUp /><h3>78%</h3><p>Learning Progress</p></div><div className="stat-card"><Clock /><h3>36h</h3><p>Study Time</p></div><div className="stat-card"><Target /><h3>24</h3><p>Quizzes Completed</p></div></div><div className="settings-card"><Activity size={28} /><h3>{t('তোমার পারফরম্যান্স রিপোর্ট', 'Performance Report')}</h3><p>{t('বাস্তব ডেটা সংযুক্ত হলে এখানে বিস্তারিত অ্যানালিটিক্স দেখা যাবে।', 'Detailed analytics will appear when real learning data is connected.')}</p></div></section>
          )}

          {page === 'achievements' && (
            <section className="section-block"><span className="eyebrow">YOUR MILESTONES</span><h2>{t('অর্জনসমূহ', 'Achievements')}</h2><div className="stats-grid"><div className="stat-card"><Flame /><h3>7 Days</h3><p>Learning Streak</p></div><div className="stat-card"><Award /><h3>8</h3><p>Badges Earned</p></div><div className="stat-card"><Star /><h3>24</h3><p>Quiz Milestones</p></div></div></section>
          )}

          {['admin', 'students', 'teachers', 'content', 'announcements', 'results'].includes(page) && (
            <section className="section-block">
              <span className="eyebrow">EDUNOVA MANAGEMENT</span>
              <h2>{currentTitle}</h2>
              <div className="stats-grid">
                <div className="stat-card"><Users /><h3>--</h3><p>Total Students</p></div>
                <div className="stat-card"><BookOpen /><h3>--</h3><p>Learning Content</p></div>
                <div className="stat-card"><ClipboardCheck /><h3>--</h3><p>Quiz Attempts</p></div>
              </div>
              <div className="settings-card"><ShieldCheck size={30} /><h3>Management Workspace</h3><p>Admin management, content publishing and reports will connect to Supabase. This screen is a UI preview, not an authorization system.</p></div>
            </section>
          )}
        </div>
      </main>
    </div>
    )
}

export default App

    

          
