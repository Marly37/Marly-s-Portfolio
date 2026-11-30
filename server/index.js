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
        'Junior AI student at Cairo University with Gen-AI internship experience at CIB Egypt, competitive programming background (ICPC), and full-stack skills across React, Node.js, REST APIs, Python, C++, and Java.',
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
            description:
                'Web-based task management platform with user authentication and account handling.',
        },
        {
            id: 2,
            title: 'Matrix Solver',
            stack: ['Java', 'OOP', 'Algorithms'],
            accent: 'red',
            description:
                'Application for complex matrix calculations focused on algorithmic efficiency and clean OOP.',
        },
        {
            id: 3,
            title: 'Music Player',
            stack: ['C++', 'GUI', 'File Handling'],
            accent: 'blue',
            description:
                'Interactive desktop music player built around state management and audio file handling.',
        },
        {
            id: 4,
            title: 'XO Game',
            stack: ['C++', 'Game Logic', 'UI'],
            accent: 'red',
            description:
                'Interactive Tic-Tac-Toe game featuring clean game-state logic and user interface.',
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