import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 5000

// Middleware to parse incoming JSON bodies and allow cross-origin requests
app.use(cors())
app.use(express.json())

const portfolioData = {
    name: 'Marly Sameh Thabet Gendy',
    role: 'AI Student · ICPC Competitor · Full-Stack & Creative Developer',
    location: 'Cairo, Egypt',
    email: 'marly.sameh18@gmail.com',
    summary:
        'As a junior Artificial Intelligence student at the Faculty of Computers and Artificial Intelligence, Cairo University(FCAI- CU), I am deeply fascinated by the intersection of mathematics and intelligent systems.My strong foundation in core mathematics—spanning calculus, linear algebra, and statistics—sharpens my analytical thinking and provides a rigorous framework for understanding machine learning concepts, data analysis, and advanced algorithms.Complementing this theoretical background, I actively build my programming capabilities in Python and C++, applying logical problem - solving and algorithmic thinking to explore data - driven solutions and artificial intelligence.I am always eager to take on new challenges and deepen my expertise in the core principles of AI.',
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

// Health check & full profile endpoint
app.get('/api/portfolio', (req, res) => {
    res.json(portfolioData)
})

// Projects-only endpoint (supports optional ?accent=blue or ?accent=red query)
app.get('/api/projects', (req, res) => {
    const { accent } = req.query
    if (accent === 'blue' || accent === 'red') {
        return res.json(portfolioData.projects.filter((p) => p.accent === accent))
    }
    res.json(portfolioData.projects)
})

// Contact form endpoint
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required.' })
    }
    console.log('New portfolio message:', { name, email, message })
    res.status(201).json({ success: true, message: 'Message received! Thanks for reaching out.' })
})

app.listen(PORT, () => {
    console.log(`Portfolio API running on http://localhost:${PORT}`)
})