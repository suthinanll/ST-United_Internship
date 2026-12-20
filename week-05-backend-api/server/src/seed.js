import bcrypt from 'bcryptjs'
import { Project, sequelize, Task, User } from './db.js'

// Deletes EVERYTHING in the database, then adds one demo account with sample data.

// Each task: title, description, status, priority, due date
const PROJECTS = [
  {
    name: 'Internship Portfolio',
    description: 'A responsive website that shows my internship work.',
    tasks: [
      ['Collect project screenshots', 'Pick two clear screenshots per project.', 'Done', 'Low', '2026-12-14'],
      ['Write the About section', 'Short introduction, skills and goals.', 'Done', 'Medium', '2026-12-16'],
      ['Design the home page layout', 'Desktop and mobile wireframes.', 'In Progress', 'High', '2026-12-21'],
      ['Build the contact form', 'Validate required fields before sending.', 'To Do', 'Medium', '2026-12-28'],
      ['Deploy to GitHub Pages', '', 'To Do', 'Low', ''],
    ],
  },
  {
    name: 'TaskFlow App',
    description: 'Kanban task manager built with React and a REST API.',
    tasks: [
      ['Set up React with Vite', 'Install Tailwind CSS and shadcn/ui.', 'Done', 'High', '2026-12-15'],
      ['Create page routes', 'Home, Projects, Board, Login and 404.', 'Done', 'High', '2026-12-16'],
      ['Connect the temporary API', 'Use fetch with json-server.', 'Done', 'Medium', '2026-12-17'],
      ['Handle loading and error states', 'Show a retry button when the API is offline.', 'In Progress', 'Medium', '2026-12-18'],
      ['Build the Express backend', 'Replace json-server with our own API.', 'To Do', 'High', '2026-12-25'],
    ],
  },
  {
    name: 'Campus Event Website',
    description: 'Event list and sign-up pages for a student club.',
    tasks: [
      ['List page requirements', 'Agree on the pages with the club.', 'Done', 'Medium', '2026-12-11'],
      ['Create the event card', 'Title, date, place and image.', 'In Progress', 'Medium', '2026-12-22'],
      ['Add a search box', 'Search events by name.', 'To Do', 'Low', '2026-12-29'],
      ['Build the sign-up form', '', 'To Do', 'High', '2027-01-05'],
      ['Test on mobile screens', 'Check 375px and 768px widths.', 'To Do', 'Medium', '2027-01-08'],
    ],
  },
]

const { DEMO_EMAIL, DEMO_PASSWORD } = process.env
if (!DEMO_EMAIL || !DEMO_PASSWORD) {
  console.error('Set DEMO_EMAIL and DEMO_PASSWORD in server/.env first (see .env.example).')
  process.exit(1)
}

await sequelize.sync({ force: true })

const user = await User.create({
  name: 'Demo User',
  email: DEMO_EMAIL,
  passwordHash: await bcrypt.hash(DEMO_PASSWORD, 10),
})

for (const { tasks, ...project } of PROJECTS) {
  const { id: projectId } = await Project.create({ ...project, userId: user.id })
  await Task.bulkCreate(
    tasks.map(([title, description, status, priority, dueDate]) => ({
      title,
      description,
      status,
      priority,
      dueDate: dueDate || null,
      projectId,
    })),
  )
}

console.log(`Sample data added. Sign in as ${DEMO_EMAIL} (the password is in server/.env).`)
await sequelize.close()
