const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'
import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const GITHUB_URL = 'https://github.com/Marly37'
const LINKEDIN_URL = 'https://www.linkedin.com/in/marly-sameh-291117386'

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(err) {
    console.error('3D Canvas error:', err)
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-950/60 via-[#070b1a] to-rose-950/50 text-xs text-slate-400">
          3D fallback active
        </div>
      )
    }
    return this.props.children
  }
}

const SIDEBAR_SECTIONS = [
  { id: 'education', label: 'Education', badge: '01' },
  { id: 'courses', label: 'Courses', badge: '02' },
  { id: 'experiences', label: 'Experiences', badge: '03' },
  { id: 'projects', label: 'Projects', badge: '04' },
  { id: 'languages', label: 'Languages', badge: '05' },
]

const FALLBACK_DATA = {
  name: 'Marly Sameh Thabet Gendy',
  role: 'AI Student · ICPC Competitor · Full-Stack & Creative Developer',
  location: 'Cairo, Egypt · marly.sameh18@gmail.com',
  summary:
    'As a junior Artificial Intelligence student at the Faculty of Computers and Artificial Intelligence, Cairo University(FCAI- CU), I am deeply fascinated by the intersection of mathematics and intelligent systems.My strong foundation in core mathematics—spanning calculus, linear algebra, and statistics—sharpens my analytical thinking and provides a rigorous framework for understanding machine learning concepts, data analysis, and advanced algorithms.Complementing this theoretical background, I actively build my programming capabilities in Python and C++, applying logical problem - solving and algorithmic thinking to explore data - driven solutions and artificial intelligence.I am always eager to take on new challenges and deepen my expertise in the core principles of AI.',
  education: [
    {
      degree: 'B.Sc. in Computers & Artificial Intelligence',
      institution: 'Cairo University',
      period: 'Junior Year (Ongoing)',
      note: 'Focus on artificial intelligence, data structures & algorithms, object-oriented programming, and software engineering.',
    },
    {
      degree: "Good Shepherd Sister's Language School (G.S.S.)",
      institution: "Good Shepherd Sister's Language School",
      period: '2010 – 2024',
      note: 'Completed primary through secondary language school education.',
    },
  ],
  // Set certificateImage to '/your-cert-file.jpg' (placed inside client/public/) for each course
  courses: [
    {
      id: 'auc-english',
      title: 'English Course at AUC',
      period: 'Ongoing',
      certificateImage: 'AUC.jpeg',
    },
    {
      id: 'huawei-ai',
      title: 'Huawei ICT Academy (AI)',
      period: 'Jul 2025',
      certificateImage: '/Huawei.png',
    },
    {
      id: 'fcai-gamedev',
      title: 'Game Development at FCAI–Cairo University',
      period: 'Sep 2025 – Dec 2025',
      certificateImage: '/Game.jpeg',
    },
    {
      id: 'sas-ai',
      title: 'AI Foundations Knowledge (SAS)',
      period: 'Jul 2026 – Aug 2026',
      certificateImage: '/SAS.png',
    },
    {
      id: 'cisco-track',
      title:
        'Cisco: Introduction To Data Science · Introduction To Modern AI · English For IT · Introduction to Cybersecurity',
      period: 'Aug 2026 – Sep 2026',
      certificateImage: '/Cisco.jpeg',
    },
  ],
  highlights: [
    {
      title: 'CIB Egypt Intern (AI)',
      period: 'Jul 2026 – Aug 2026',
      detail: 'Explored AI, data science, cybersecurity, and sustainability in banking.',
    },
    {
      title: 'Problem Solving Competition (ICPC)',
      period: 'Oct 2025 – Aug 2026',
      detail: 'Competitive algorithmic problem solving under time pressure (JMM Team).',
    },
  ],
  normalLanguages: [
    { name: 'Arabic', proficiency: 'Native', accent: 'blue' },
    { name: 'English', proficiency: 'Professional Working Proficiency', accent: 'red' },
    { name: 'French', proficiency: 'Elementary Proficiency', accent: 'blue' },
  ],
  programmingLanguages: [
    { name: 'C++', level: 'Competitive Programming & OOP', accent: 'blue' },
    { name: 'Python', level: 'AI / ML & Scripting', accent: 'red' },
    { name: 'JavaScript', level: 'React, Vite & Node.js', accent: 'blue' },
    { name: 'Java', level: 'OOP & Algorithms', accent: 'red' },
    { name: 'HTML5 & CSS3', level: 'Responsive UI & Tailwind', accent: 'blue' },
    { name: 'SQL', level: 'Relational Queries & Data', accent: 'red' },
    { name: 'C#', level: 'Database GUI & Neon Velocity Project', accent: 'blue' },
    { name: 'C', level: 'Computer Architecture Course', accent: 'red' },
    { name: 'Assembly', level: 'Low-Level & Computer Architecture(MIPS)', accent: 'blue' },
  ],
  // Add GitHub URLs in githubUrl (e.g., 'https://github.com/username/repo') as you publish them
  projects: [
    {
      id: 1,
      title: 'EduTasker',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      accent: 'blue',
      githubUrl: 'https://github.com/Marly37/EduTasker.git',
      description: 'Web-based task management platform with user authentication and account handling.',
      details:
        'Designed to organize academic and personal tasks with structured client-side state, account workflows, and responsive UI styling.',
    },
    {
      id: 2,
      title: 'Matrix Solver',
      stack: ['Java', 'OOP', 'Algorithms'],
      accent: 'red',
      githubUrl: 'https://github.com/Marly37/Matrix-Solver.git',
      description: 'Application for complex matrix calculations focused on algorithmic efficiency and clean OOP.',
      details:
        'Built with modular object-oriented classes in Java to handle matrix operations cleanly and predictably.',
    },
    {
      id: 3,
      title: 'Music Player',
      stack: ['C++', 'GUI', 'File Handling'],
      accent: 'blue',
      githubUrl: 'https://github.com/Marly37/Handmade-Spotify-.git',
      description: 'Interactive desktop music player built around state management and audio file handling.',
      details:
        'Combines graphical interface controls with playback state tracking and local audio file management in C++.',
    },
    {
      id: 4,
      title: 'XO Game',
      stack: ['C++', 'Game Logic', 'UI'],
      accent: 'red',
      githubUrl: 'https://github.com/Marly37/Game-Night.git',
      description: 'Interactive Tic-Tac-Toe game featuring clean game-state logic and user interface.',
      details:
        'Implements win/draw state evaluation, turn management, and a clean interactive interface in C++.',
    },
    {
      id: 5,
      title: 'CS241: Cloud-Cluster CPU Scheduling Simulator',
      stack: ['Java', 'OS Scheduling', 'Concurrency'],
      accent: 'blue',
      githubUrl: 'https://github.com/Marly37/Cloud-Cluster-CPU-Scheduling.git',
      description:
        'A Java-based operating system CPU scheduling simulator designed for a cloud node executing mixed containerized workloads—balancing latency-sensitive interactive services (e.g., live web servers) and CPU-heavy batch jobs (e.g., PyTorch model training).',
      details:
        'Simulates multi-workload cloud node scheduling trade-offs between low-latency interactive requests and throughput-oriented batch execution.',
    },
    {
      id: 6,
      title: "Tech Titan's Financial Dashboard",
      stack: ['Full-Stack', 'Data Visualization', 'Finance'],
      accent: 'red',
      githubUrl: 'https://github.com/Marly37/Tech-Titan-s.git',
      description:
        'A comprehensive, full-stack financial dashboard and budgeting application designed to help users track their income, expenses, budgets, and financial goals.',
      details:
        'Provides structured budgeting workflows, expense/income tracking, and goal progress views.',
    },
    {
      id: 7,
      title: 'Neon-Velocity',
      stack: ['Unity', 'C#', 'Game Dev'],
      accent: 'blue',
      githubUrl: 'https://github.com/Marly37/Neon-Velocity.git',
      description: 'Game development project car race with neon design (Unity).',
      details:
        'High-contrast neon-styled racing experience developed in Unity with custom gameplay mechanics.',
    },
    {
      id: 8,
      title: 'Baby-PhotoShop',
      stack: ['C++', 'CLI', 'Image Processing'],
      accent: 'red',
      githubUrl: 'https://github.com/mariamemad347/Baby-PhotoShop.git',
      description:
        'A console-based mini Photoshop built in C++. It performs basic image editing operations — reading, processing, and saving images — all through command-line input. The goal is to understand how image manipulation works behind the scenes.',
      details:
        'Focuses on low-level image buffer parsing, pixel-level transformations, and file output from the command line.',
    },
  ],
}

function InteractiveParticleField({ count = 420, scrollRef }) {
  const pointsRef = useRef()
  const { pointer } = useThree()

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const blueColor = new THREE.Color('#38bdf8')
    const redColor = new THREE.Color('#ff2a5f')
    const deepBlue = new THREE.Color('#1d4ed8')

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      pos[i3] = (Math.random() - 0.5) * 14
      pos[i3 + 1] = (Math.random() - 0.5) * 9
      pos[i3 + 2] = (Math.random() - 0.5) * 10 - 1.5

      const pick = i % 3
      const chosen = pick === 0 ? blueColor : pick === 1 ? redColor : deepBlue
      col[i3] = chosen.r
      col[i3 + 1] = chosen.g
      col[i3 + 2] = chosen.b
    }
    return { positions: pos, colors: col }
  }, [count])

  useFrame((_, delta) => {
    if (!pointsRef.current) return
    const scroll = scrollRef?.current ?? 0

    pointsRef.current.rotation.y += delta * 0.04 + pointer.x * delta * 0.18
    pointsRef.current.rotation.x += delta * 0.02 - pointer.y * delta * 0.14

    const targetZ = scroll * 2.2
    const targetRotZ = scroll * Math.PI * 0.35
    pointsRef.current.position.z = THREE.MathUtils.lerp(
      pointsRef.current.position.z,
      targetZ,
      delta * 4
    )
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      targetRotZ,
      delta * 3
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function DualCore3D({ scrollRef }) {
  const groupRef = useRef()
  const ringRef = useRef()
  const innerRingRef = useRef()
  const { pointer, camera } = useThree()

  useFrame((_, delta) => {
    const scroll = scrollRef?.current ?? 0

    const targetX =
      scroll < 0.5
        ? THREE.MathUtils.lerp(1.4, -0.6, scroll * 2)
        : THREE.MathUtils.lerp(-0.6, 0, (scroll - 0.5) * 2)

    const targetY = Math.sin(scroll * Math.PI) * 0.25 - scroll * 0.15
    const targetZ = -scroll * 0.9
    const targetScale = 1 + Math.sin(scroll * Math.PI) * 0.18

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        delta * 4
      )
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        delta * 4
      )
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        targetZ,
        delta * 4
      )
      const nextScale = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, delta * 4)
      groupRef.current.scale.set(nextScale, nextScale, nextScale)
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        scroll * Math.PI * 1.2,
        delta * 3
      )
    }

    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -scroll * 0.9, delta * 3)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.6 + scroll * 0.6, delta * 3)

    const spinBoost = 1 + scroll * 1.4
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.25 * spinBoost + pointer.y * delta * 0.5
      ringRef.current.rotation.y += delta * 0.35 * spinBoost + pointer.x * delta * 0.5
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 0.45 * spinBoost
      innerRingRef.current.rotation.z += delta * 0.2 * spinBoost
    }
  })

  return (
    <group ref={groupRef} position={[1.4, 0, 0]}>
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.5}>
        <mesh scale={1.2}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#2563eb"
            emissive="#0f296b"
            emissiveIntensity={0.65}
            distort={0.35}
            speed={2}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>
      </Float>

      <mesh ref={ringRef} scale={1.95}>
        <torusGeometry args={[1, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#ff2a5f"
          emissive="#ef4444"
          emissiveIntensity={0.9}
          wireframe
        />
      </mesh>

      <mesh ref={innerRingRef} scale={1.62} rotation={[Math.PI / 3, 0, 0]}>
        <octahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#1d4ed8"
          emissiveIntensity={0.55}
          wireframe
        />
      </mesh>
    </group>
  )
}

export default function App() {
  const [data, setData] = useState(FALLBACK_DATA)
  const [filter, setFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [previewCert, setPreviewCert] = useState(null)
  const [activeSection, setActiveSection] = useState('education')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [contactStatus, setContactStatus] = useState({ state: 'idle', text: '' })
  const [spotlight, setSpotlight] = useState({ x: 50, y: 35 })
  const [scrollPercent, setScrollPercent] = useState(0)
  const scrollRef = useRef(0)

  useEffect(() => {
    fetch('http://localhost:5000/api/portfolio')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((apiData) =>
        setData((prev) => ({
          ...prev,
          education: apiData.education || prev.education,
          courses: apiData.courses || prev.courses,
          highlights: apiData.highlights || prev.highlights,
          normalLanguages: apiData.normalLanguages || prev.normalLanguages,
          programmingLanguages: apiData.programmingLanguages || prev.programmingLanguages,
          name: apiData.name || prev.name,
          role: apiData.role || prev.role,
          location: apiData.location || prev.location,
          summary: apiData.summary || prev.summary,
          projects:
            apiData.projects?.map((p) => {
              const fallbackMatch = prev.projects.find((fp) => fp.title === p.title)
              return { ...fallbackMatch, ...p }
            }) || prev.projects,
        }))
      )
      .catch(() => { })
  }, [])

  useEffect(() => {
    function handleScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0
      scrollRef.current = progress
      setScrollPercent(Math.round(progress * 100))

      for (const sec of SIDEBAR_SECTIONS) {
        const el = document.getElementById(sec.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 220 && rect.bottom >= 140) {
          setActiveSection(sec.id)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (!selectedProject && !previewCert) return
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setSelectedProject(null)
        setPreviewCert(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject, previewCert])

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setSpotlight({ x, y })
  }

  function scrollToSection(id) {
    setActiveSection(id)
    setSidebarOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function inquireAboutProject(projectTitle) {
    setForm((prev) => ({
      ...prev,
      message: prev.message || `Hi Marly, I'd love to know more about your ${projectTitle} project!`,
    }))
    setSelectedProject(null)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const visibleProjects =
    filter === 'all' ? data.projects : data.projects.filter((p) => p.accent === filter)

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setContactStatus({ state: 'sending', text: 'Sending your message...' })

    try {
      const accessKey =
        import.meta.env.VITE_WEB3FORMS_KEY || 'c342c595-2e4d-4276-9868-05a101421b04'

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio Message from ${contactForm.name}`,
          from_name: 'Marly Portfolio Contact Form',
          name: contactForm.name,
          email: contactForm.email,
          message: contactForm.message,
        }),
      })

      const result = await res.json()
      if (!res.ok || !result.success) {
        throw new Error(result.message || 'Unable to send message.')
      }

      setContactStatus({
        state: 'success',
        text: 'Message sent! Thank you for reaching out.',
      })
      setContactForm({ name: '', email: '', message: '' })
    } catch (err) {
      setContactStatus({
        state: 'error',
        text: err.message || 'Could not send message. Please try again or email directly.',
      })
    }
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen scroll-smooth bg-[#05070f] text-slate-100 selection:bg-rose-500/40 selection:text-sky-200"
    >
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 z-40 h-1 w-full bg-slate-900/80">
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-rose-500 transition-[width] duration-75"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      {/* Interactive Cursor-Tracking Blue & Red Aura */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(650px circle at ${spotlight.x}% ${spotlight.y}%, rgba(56, 189, 248, 0.14), rgba(255, 42, 95, 0.08) 35%, transparent 70%)`,
        }}
      />

      {/* Subtle Blue & Red Grid Background */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(37,99,235,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,68,68,0.14) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Full-Viewport Interactive 3D Particle + Core Background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <SceneErrorBoundary>
          <Canvas camera={{ position: [0, 0, 5.6], fov: 45 }}>
            <color attach="background" args={['#05070f']} />
            <ambientLight intensity={0.65} />
            <directionalLight position={[5, 5, 5]} intensity={2} color="#38bdf8" />
            <pointLight position={[4, 4, 4]} intensity={2.5} color="#38bdf8" />
            <pointLight position={[-4, -3, 3]} intensity={2.5} color="#ff2a5f" />
            <InteractiveParticleField count={420} scrollRef={scrollRef} />
            <DualCore3D scrollRef={scrollRef} />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </SceneErrorBoundary>
      </div>

      {/* Mobile Sidebar Toggle */}
      <div className="sticky top-2 z-30 mx-auto mt-2 flex max-w-6xl items-center justify-between px-4 lg:hidden">
        <button
          onClick={() => setSidebarOpen((prev) => !prev)}
          className="cursor-pointer rounded-xl border border-sky-400/35 bg-[#090d1c]/90 px-4 py-2 text-xs font-semibold text-sky-300 backdrop-blur-md"
        >
          {sidebarOpen ? 'Close Menu ✕' : 'Sections ☰'}
        </button>
        <a
          href="#contact"
          className="rounded-xl border border-rose-500/35 bg-rose-950/60 px-3.5 py-2 text-xs font-semibold text-rose-200 backdrop-blur-md"
        >
          Contact
        </a>
      </div>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <aside className="fixed top-14 left-4 z-30 w-60 rounded-2xl border border-sky-500/30 bg-[#070b1a]/95 p-4 shadow-2xl backdrop-blur-lg lg:hidden">
          <p className="mb-3 px-2 text-[11px] font-semibold tracking-widest text-rose-400 uppercase">
            Portfolio Index
          </p>
          <nav className="space-y-1">
            {SIDEBAR_SECTIONS.map((sec) => {
              const active = activeSection === sec.id
              return (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition ${active
                    ? 'border border-sky-400/40 bg-gradient-to-r from-blue-900/50 to-rose-950/50 text-white'
                    : 'text-slate-300 hover:bg-slate-900/70 hover:text-sky-300'
                    }`}
                >
                  <span>{sec.label}</span>
                  <span className="text-xs text-rose-400/80">{sec.badge}</span>
                </button>
              )
            })}
          </nav>
          <div className="mt-4 flex gap-2 border-t border-slate-800/90 pt-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="flex-1 rounded-lg border border-sky-400/30 bg-blue-950/40 px-2.5 py-1.5 text-center text-xs font-semibold text-sky-300"
            >
              GitHub ↗
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="flex-1 rounded-lg border border-rose-400/30 bg-rose-950/40 px-2.5 py-1.5 text-center text-xs font-semibold text-rose-300"
            >
              LinkedIn ↗
            </a>
          </div>
        </aside>
      )}

      {/* Desktop Left Sidebar + Main Content Wrapper */}
      <div className="relative z-10 mx-auto flex max-w-7xl gap-8 px-4 pt-6 pb-24 sm:px-6 lg:pt-10">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-8 rounded-2xl border border-sky-500/30 bg-[#070b1a]/80 p-5 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-3 border-b border-slate-800/90 pb-4">
              <img
                src="/marly-profile.jpeg"
                alt={data.name}
                className="h-10 w-10 shrink-0 rounded-full border border-sky-400/50 object-cover object-top ring-1 ring-rose-500/40"
              />
              <div className="min-w-0">
                <p className="truncate bg-gradient-to-r from-sky-300 to-rose-400 bg-clip-text text-sm font-extrabold tracking-wider text-transparent uppercase">
                  Marly Sameh
                </p>
                <p className="mt-0.5 text-xs text-slate-400">AI · ICPC · Full-Stack</p>
              </div>
            </div>

            <nav aria-label="Portfolio sections" className="mt-4 space-y-1.5">
              {SIDEBAR_SECTIONS.map((sec) => {
                const active = activeSection === sec.id
                return (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${active
                      ? 'border border-rose-400/40 bg-gradient-to-r from-blue-600/35 to-rose-600/35 text-white shadow-sm'
                      : 'border border-transparent text-slate-300 hover:border-sky-500/25 hover:bg-blue-950/30 hover:text-sky-300'
                      }`}
                  >
                    <span>{sec.label}</span>
                    <span
                      className={`text-xs font-semibold ${active ? 'text-rose-300' : 'text-slate-500'
                        }`}
                    >
                      {sec.badge}
                    </span>
                  </button>
                )
              })}
            </nav>

            <div className="mt-5 border-t border-slate-800/90 pt-4">
              <div className="mb-2.5 flex gap-2">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 rounded-xl border border-sky-400/30 bg-blue-950/35 px-3 py-2 text-center text-xs font-semibold text-sky-300 transition hover:border-sky-300"
                >
                  GitHub ↗
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 rounded-xl border border-rose-400/30 bg-rose-950/35 px-3 py-2 text-center text-xs font-semibold text-rose-300 transition hover:border-rose-300"
                >
                  LinkedIn ↗
                </a>
              </div>

              <a
                href="#contact"
                className="block w-full rounded-xl bg-gradient-to-r from-blue-600 to-rose-600 px-3.5 py-2 text-center text-xs font-semibold text-white transition hover:opacity-95"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </aside>

        {/* Right Column */}
        <div className="min-w-0 flex-1 space-y-16">
          {/* Hero Section with Framed Portrait */}
          <header
            id="hero"
            className="flex min-h-[64vh] flex-col-reverse items-center justify-between gap-10 pt-4 pb-6 md:flex-row"
          >
            <div className="max-w-2xl">
              <span className="mb-3 inline-block rounded-full border border-sky-400/40 bg-blue-950/60 px-3.5 py-1 text-xs font-medium tracking-wider text-sky-300 uppercase backdrop-blur-md">
                {data.location}
              </span>
              <h1 className="bg-gradient-to-r from-sky-300 via-blue-400 to-rose-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                {data.name}
              </h1>
              <p className="mt-2 text-base font-medium text-rose-300/90 sm:text-lg">
                {data.role}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {data.summary}
              </p>
            </div>

            <div className="relative shrink-0">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue-600/45 via-transparent to-rose-500/45 blur-xl" />
              <div className="relative h-52 w-52 overflow-hidden rounded-3xl border border-sky-400/40 bg-slate-900/80 shadow-2xl ring-2 ring-rose-500/30 sm:h-60 sm:w-60">
                <img
                  src="/marly-profile.jpeg"
                  alt={data.name}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070f]/60 via-transparent to-blue-500/10" />
              </div>
            </div>
          </header>

          <main className="space-y-16">
            {/* 01. Education */}
            <section
              id="education"
              className="scroll-mt-10 rounded-2xl border border-sky-500/35 bg-blue-950/25 p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-sky-300">Education</h2>
                <span className="text-xs font-semibold text-rose-400 uppercase">01</span>
              </div>
              <div className="mt-4 space-y-4">
                {data.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-blue-400/25 bg-[#090d1c]/85 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                      <span className="text-xs font-medium text-sky-300">{edu.period}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-rose-300">{edu.institution}</p>
                    <p className="mt-2 text-sm text-slate-300">{edu.note}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 02. Courses (with Certificate Photo Slots) */}
            <section
              id="courses"
              className="scroll-mt-10 rounded-2xl border border-rose-500/35 bg-[#1a0812]/35 p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-rose-300">Courses</h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Each course includes a certificate photo slot (`certificateImage`) in `App.jsx`
                  </p>
                </div>
                <span className="text-xs font-semibold text-sky-400 uppercase">02</span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {data.courses.map((course, idx) => (
                  <div
                    key={course.id}
                    className={`flex flex-col justify-between rounded-xl border p-4 ${idx % 2 === 0
                      ? 'border-sky-400/30 bg-blue-950/30'
                      : 'border-rose-400/30 bg-rose-950/30'
                      }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-white sm:text-base">
                          {course.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-rose-300">{course.period}</p>
                    </div>

                    {/* Certificate Photo Slot */}
                    <div className="mt-4">
                      {course.certificateImage ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewCert({ title: course.title, image: course.certificateImage })
                          }
                          className="group relative h-28 w-full cursor-pointer overflow-hidden rounded-lg border border-sky-400/30 bg-slate-950/80"
                        >
                          <img
                            src={course.certificateImage}
                            alt={`${course.title} certificate`}
                            className="h-full w-full object-cover transition group-hover:scale-105"
                          />
                          <span className="absolute right-2 bottom-2 rounded bg-black/75 px-2 py-0.5 text-[11px] text-sky-200">
                            View Certificate
                          </span>
                        </button>
                      ) : (
                        <div className="flex h-24 w-full items-center justify-center rounded-lg border border-dashed border-slate-700/90 bg-slate-950/55 px-3 text-center text-xs text-slate-400">
                          Certificate Photo Slot — add image path in `certificateImage`
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 03. Experiences */}
            <section
              id="experiences"
              className="scroll-mt-10 rounded-2xl border border-blue-500/30 bg-blue-950/25 p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-sky-300">Experiences</h2>
                <span className="text-xs font-semibold text-rose-400 uppercase">03</span>
              </div>
              <div className="mt-4 space-y-4">
                {data.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-rose-500/25 bg-[#090d1c]/85 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <span className="text-xs font-medium text-rose-400">{item.period}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04. Projects (with GitHub Link Slots) */}
            <section id="projects" className="scroll-mt-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">Projects</h2>
                  <p className="text-sm text-slate-400">
                    Click any card to inspect details & GitHub slot · Fetched from{' '}
                    <code className="text-sky-300">GET /api/projects</code>
                  </p>
                </div>
                <div className="flex gap-2">
                  {['all', 'blue', 'red'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setFilter(tab)}
                      className={`cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-semibold uppercase transition ${filter === tab
                        ? 'border-rose-400 bg-gradient-to-r from-blue-600 to-rose-600 text-white'
                        : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-sky-400/50'
                        }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {visibleProjects.map((project) => {
                  const isBlue = project.accent === 'blue'
                  return (
                    <article
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-6 backdrop-blur-md transition hover:-translate-y-0.5 ${isBlue
                        ? 'border-sky-500/35 bg-blue-950/25 hover:border-sky-400'
                        : 'border-rose-500/35 bg-rose-950/20 hover:border-rose-400'
                        }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3
                            className={`text-xl font-bold ${isBlue ? 'text-sky-300' : 'text-rose-300'
                              }`}
                          >
                            {project.title}
                          </h3>
                          <span className="shrink-0 text-xs text-slate-400">Inspect →</span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-4 space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-slate-900/90 px-2.5 py-1 text-xs text-slate-200 ring-1 ring-white/10"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div onClick={(e) => e.stopPropagation()} className="pt-1">
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-sky-300 transition hover:border-rose-400/50 hover:text-rose-200"
                            >
                              GitHub Repository ↗
                            </a>
                          ) : (
                            <span className="inline-block rounded-lg border border-dashed border-slate-700 bg-slate-950/50 px-3 py-1 text-[11px] text-slate-400">
                              GitHub Link: add `githubUrl` in `App.jsx`
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>

            {/* 05. Languages (Normal Languages + Programming Languages) */}
            <section
              id="languages"
              className="scroll-mt-10 rounded-2xl border border-sky-500/35 bg-blue-950/25 p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-sky-300">Languages</h2>
                <span className="text-xs font-semibold text-rose-400 uppercase">05</span>
              </div>

              <div className="mt-5 grid gap-6 md:grid-cols-2">
                {/* Normal Languages */}
                <div className="rounded-xl border border-rose-500/25 bg-[#090d1c]/85 p-4">
                  <h3 className="text-base font-bold text-rose-300">Normal Languages</h3>
                  <div className="mt-3 space-y-2.5">
                    {data.normalLanguages.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-800/90 bg-slate-950/70 px-3.5 py-2.5"
                      >
                        <span className="text-sm font-semibold text-white">{lang.name}</span>
                        <span
                          className={`text-right text-xs font-medium ${lang.accent === 'blue' ? 'text-sky-300' : 'text-rose-300'
                            }`}
                        >
                          {lang.proficiency}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Programming Languages */}
                <div className="rounded-xl border border-sky-500/25 bg-[#090d1c]/85 p-4">
                  <h3 className="text-base font-bold text-sky-300">Programming Languages</h3>
                  <div className="mt-3 space-y-2.5">
                    {data.programmingLanguages.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex items-center justify-between gap-3 rounded-lg border border-slate-800/90 bg-slate-950/70 px-3.5 py-2.5"
                      >
                        <span className="shrink-0 text-sm font-semibold text-white">
                          {lang.name}
                        </span>
                        <span
                          className={`text-right text-xs font-medium ${lang.accent === 'blue' ? 'text-sky-300' : 'text-rose-300'
                            }`}
                        >
                          {lang.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section
              id="contact"
              className="scroll-mt-10 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-950/35 via-[#090c1a]/80 to-rose-950/30 p-6 backdrop-blur-md sm:p-8"
            >
              <h2 className="text-2xl font-bold text-white">Send a Message</h2>
              <p className="mt-1 text-sm text-slate-300">
                Submits directly to your Node.js REST endpoint (
                <code className="text-rose-300">POST /api/contact</code>).
              </p>
              <section
                id="contact"
                className="scroll-mt-10 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-950/35 via-[#090c1a]/80 to-rose-950/30 p-6 backdrop-blur-md sm:p-8"
              >
                <h2 className="text-2xl font-bold text-white">Send a Message</h2>
                <p className="mt-1 text-sm text-slate-300">
                  Submits directly to your Node.js REST endpoint (
                  <code className="text-rose-300">POST /api/contact</code>).
                </p>

                {/* Paste the GitHub, LinkedIn, and Email buttons right here */}
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://github.com/Marly37"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-blue-950/40 px-4 py-2 text-xs font-semibold text-sky-300 transition hover:border-sky-300 hover:bg-blue-900/50 sm:text-sm"
                  >
                    <span>GitHub</span>
                    <span>↗</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/marly-sameh-291117386"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-rose-400/35 bg-rose-950/40 px-4 py-2 text-xs font-semibold text-rose-300 transition hover:border-rose-300 hover:bg-rose-900/50 sm:text-sm"
                  >
                    <span>LinkedIn</span>
                    <span>↗</span>
                  </a>
                  <a
                    href="mailto:marly.sameh18@gmail.com"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/40 hover:text-sky-200 sm:text-sm"
                  >
                    <span>marly.sameh18@gmail.com</span>
                  </a>
                </div>

                <form onSubmit={handleContactSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                  {/* ...existing inputs and submit button... */}
                </form>
              </section>
              <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your name"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-400"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-sky-400"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Write your message here..."
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-rose-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactStatus.state === 'sending'}
                  className="rounded-xl bg-gradient-to-r from-sky-500 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {contactStatus.state === 'sending' ? 'Sending...' : 'Send Message'}
                </button>

                {contactStatus.text && (
                  <p
                    role="status"
                    className={`text-xs font-medium ${contactStatus.state === 'success'
                      ? 'text-emerald-400'
                      : contactStatus.state === 'error'
                        ? 'text-rose-400'
                        : 'text-sky-300'
                      }`}
                  >
                    {contactStatus.text}
                  </p>
                )}
              </form>
            </section>
            {/* Footer */}
            <footer className="rounded-2xl border border-slate-800/90 bg-[#070b1a]/80 px-6 py-6 backdrop-blur-md">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="bg-gradient-to-r from-sky-300 to-rose-400 bg-clip-text text-sm font-bold text-transparent">
                    {data.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Cairo, Egypt · React, Three.js, Tailwind CSS &amp; Node.js/Express
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-300">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-sky-300"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-rose-300"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href="mailto:marly.sameh18@gmail.com"
                    className="transition hover:text-sky-300"
                  >
                    marly.sameh18@gmail.com
                  </a>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-[11px] text-slate-500">
                <span>© {new Date().getFullYear()} {data.name}. All rights reserved.</span>
                <span>Scroll progress: {scrollPercent}%</span>
              </div>
            </footer>
          </main>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-sky-400/35 bg-[#090d1c] p-6 shadow-2xl ring-1 ring-rose-500/30"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-semibold uppercase ${selectedProject.accent === 'blue'
                    ? 'bg-blue-950 text-sky-300 ring-1 ring-sky-400/30'
                    : 'bg-rose-950 text-rose-300 ring-1 ring-rose-400/30'
                    }`}
                >
                  {selectedProject.accent} track
                </span>
                <h3 className="mt-2 text-2xl font-bold text-white">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="cursor-pointer rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:border-rose-400 hover:text-white"
              >
                ESC
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selectedProject.description}
            </p>
            {selectedProject.details && (
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {selectedProject.details}
              </p>
            )}

            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
              <span className="font-semibold text-sky-300">GitHub Link: </span>
              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-rose-300 underline hover:text-rose-200"
                >
                  {selectedProject.githubUrl}
                </a>
              ) : (
                <span className="text-slate-400">
                  Not added yet — set `githubUrl` on this project in `FALLBACK_DATA`.
                </span>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-slate-900 px-3 py-1 text-xs font-medium text-slate-200 ring-1 ring-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedProject(null)}
                className="cursor-pointer rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-900"
              >
                Close
              </button>
              <button
                onClick={() => inquireAboutProject(selectedProject.title)}
                className="cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 to-rose-600 px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                Ask About This Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Image Preview Modal */}
      {previewCert && (
        <div
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-sky-400/35 bg-[#090d1c] p-5 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="text-base font-bold text-white">{previewCert.title}</h3>
              <button
                onClick={() => setPreviewCert(null)}
                className="cursor-pointer rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:border-rose-400"
              >
                Close ✕
              </button>
            </div>
            <img
              src={previewCert.image}
              alt={previewCert.title}
              className="max-h-[70vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}