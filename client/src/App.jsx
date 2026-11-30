import { Component, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls, Environment } from '@react-three/drei'

// Catches 3D/WebGL crashes so the whole page never goes blank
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
          3D fallback active (WebGL unavailable or context lost)
        </div>
      )
    }
    return this.props.children
  }
}

const FALLBACK_DATA = {
  name: 'Marly Sameh Thabet Gendy',
  role: 'AI Student · ICPC Competitor · Full-Stack & Creative Developer',
  location: 'Cairo, Egypt · marly.sameh18@gmail.com',
  summary:
    'Junior AI student at Cairo University with Gen-AI internship experience at CIB Egypt, ICPC problem-solving experience, and full-stack skills in React, Node.js, REST APIs, Python, C++, and Java.',
  skills: [
    'React & Three.js',
    'HTML5 / CSS3 / JavaScript',
    'Node.js & REST APIs',
    'Python & C++ & Java',
    'AI / ML / Data Science',
    'SQL & Git/GitHub',
  ],
  highlights: [
    {
      title: 'Gen-AI Intern — CIB Egypt',
      period: 'Jul 2026 – Aug 2026',
      detail: 'Explored AI, data science, cybersecurity, and sustainability in banking.',
    },
    {
      title: 'ICPC Competitor (JMM Team)',
      period: 'Aug 2026',
      detail: 'Algorithmic problem solving under time pressure using C++ and Python.',
    },
  ],
  projects: [
    {
      id: 1,
      title: 'EduTasker',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      accent: 'blue',
      description: 'Web-based task management system with authentication and account handling.',
    },
    {
      id: 2,
      title: 'Matrix Solver',
      stack: ['Java', 'OOP', 'Algorithms'],
      accent: 'red',
      description: 'Complex matrix calculations emphasizing algorithmic efficiency and clean OOP.',
    },
    {
      id: 3,
      title: 'Music Player',
      stack: ['C++', 'GUI', 'File Handling'],
      accent: 'blue',
      description: 'Interactive music player with GUI design, state management, and file handling.',
    },
    {
      id: 4,
      title: 'XO Game',
      stack: ['C++', 'Game Logic', 'UI'],
      accent: 'red',
      description: 'Interactive Tic-Tac-Toe game with game-state logic and user interface.',
    },
  ],
}

function DualCore3D() {
  const ringRef = useRef()
  const innerRingRef = useRef()

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.25
      ringRef.current.rotation.y += delta * 0.35
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 0.45
      innerRingRef.current.rotation.z += delta * 0.2
    }
  })

  return (
    <group>
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.5}>
        <mesh scale={1.35}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#2563eb"
            emissive="#0f296b"
            emissiveIntensity={0.6}
            distort={0.35}
            speed={2}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>
      </Float>

      <mesh ref={ringRef} scale={2.15}>
        <torusGeometry args={[1, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#ff2a5f"
          emissive="#ef4444"
          emissiveIntensity={0.9}
          wireframe
        />
      </mesh>

      <mesh ref={innerRingRef} scale={1.8} rotation={[Math.PI / 3, 0, 0]}>
        <octahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#1d4ed8"
          emissiveIntensity={0.5}
          wireframe
        />
      </mesh>
    </group>
  )
}

export default function App() {
  const [data, setData] = useState(FALLBACK_DATA)
  const [filter, setFilter] = useState('all')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetch('http://localhost:5000/api/portfolio')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((apiData) => setData(apiData))
      .catch(() => { })
  }, [])

  const visibleProjects =
    filter === 'all' ? data.projects : data.projects.filter((p) => p.accent === filter)

  async function handleContactSubmit(e) {
    e.preventDefault()
    setStatus('Sending...')
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await res.json()
      if (!res.ok) {
        setStatus(result.error || 'Could not send message.')
        return
      }
      setStatus(result.message)
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('Backend offline—start server/index.js on port 5000 to test POST /api/contact.')
    }
  }

  return (
    <div className="relative min-h-screen bg-[#05070f] text-slate-100 selection:bg-rose-500/40 selection:text-sky-200">
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(37,99,235,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,68,68,0.14) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative h-[68vh] w-full">
        <div className="absolute inset-0 z-0">
          <SceneErrorBoundary>
            <Canvas camera={{ position: [0, 0, 5.2], fov: 45 }}>
              <ambientLight intensity={0.45} />
              <pointLight position={[4, 4, 4]} intensity={2.5} color="#38bdf8" />
              <pointLight position={[-4, -3, 3]} intensity={2.5} color="#ff2a5f" />
              <Environment preset="night" />
              <DualCore3D />
              <OrbitControls enableZoom={false} />
            </Canvas>
          </SceneErrorBoundary>
        </div>

        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-6">
          <span className="mb-3 w-fit rounded-full border border-sky-400/40 bg-blue-950/60 px-3.5 py-1 text-xs font-medium tracking-wider text-sky-300 uppercase backdrop-blur-md">
            {data.location}
          </span>
          <h1 className="bg-gradient-to-r from-sky-300 via-blue-400 to-rose-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            {data.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-rose-300/90">{data.role}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {data.summary}
          </p>
        </div>
      </div>

      <main className="relative z-10 mx-auto max-w-6xl space-y-16 px-6 pb-24">
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-blue-500/30 bg-blue-950/25 p-6 backdrop-blur-md">
            <h2 className="text-xl font-bold text-sky-300">Experience & Competitions</h2>
            <div className="mt-4 space-y-4">
              {data.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-rose-500/25 bg-[#090d1c]/80 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <span className="text-xs font-medium text-rose-400">{item.period}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-rose-500/30 bg-[#1a0812]/35 p-6 backdrop-blur-md">
            <h2 className="text-xl font-bold text-rose-300">Core Stack & Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {data.skills.map((skill, idx) => (
                <span
                  key={skill}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${idx % 2 === 0
                    ? 'border-sky-400/35 bg-blue-900/30 text-sky-200'
                    : 'border-rose-400/35 bg-rose-950/40 text-rose-200'
                    }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white">Projects</h2>
              <p className="text-sm text-slate-400">
                Fetched from <code className="text-sky-300">GET /api/projects</code>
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
                  className={`rounded-2xl border p-6 backdrop-blur-md transition ${isBlue
                    ? 'border-sky-500/35 bg-blue-950/25 hover:border-sky-400'
                    : 'border-rose-500/35 bg-rose-950/20 hover:border-rose-400'
                    }`}
                >
                  <h3 className={`text-xl font-bold ${isBlue ? 'text-sky-300' : 'text-rose-300'}`}>
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-900/90 px-2.5 py-1 text-xs text-slate-200 ring-1 ring-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-950/35 via-[#090c1a]/80 to-rose-950/30 p-6 backdrop-blur-md sm:p-8">
          <h2 className="text-2xl font-bold text-white">Send a Message</h2>
          <p className="mt-1 text-sm text-slate-300">
            Submits directly to your Node.js REST endpoint (<code className="text-rose-300">POST /api/contact</code>).
          </p>

          <form onSubmit={handleContactSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-sky-500/30 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none focus:border-sky-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-rose-500/30 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none focus:border-rose-400"
            />
            <textarea
              rows={4}
              placeholder="Write your message..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="rounded-xl border border-blue-500/30 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none focus:border-sky-400 sm:col-span-2"
            />
            <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/60 hover:opacity-95"
              >
                Send Message
              </button>
              {status && <p className="text-sm font-medium text-sky-300">{status}</p>}
            </div>
          </form>
        </section>
      </main>
    </div>
  )
}