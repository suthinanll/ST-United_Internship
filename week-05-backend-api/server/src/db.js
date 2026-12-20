import fs from 'node:fs'
import path from 'node:path'
import { DataTypes, Sequelize } from 'sequelize'
import { DB_FILE } from './config.js'

export const STATUSES = ['To Do', 'In Progress', 'Done']
export const PRIORITIES = ['Low', 'Medium', 'High']

fs.mkdirSync(path.dirname(DB_FILE), { recursive: true })

export const sequelize = new Sequelize({ dialect: 'sqlite', storage: DB_FILE, logging: false })

// A new object for every column: Sequelize writes into it, so columns must not share one.
const text = (options) => ({ type: DataTypes.TEXT, allowNull: false, ...options })

export const User = sequelize.define('User', {
  name: text(),
  email: text({ unique: true }),
  passwordHash: text(),
})

export const Project = sequelize.define('Project', {
  name: text(),
  description: text({ defaultValue: '' }),
})

export const Task = sequelize.define('Task', {
  title: text(),
  description: text({ defaultValue: '' }),
  status: text({ defaultValue: 'To Do' }),
  priority: text({ defaultValue: 'Medium' }),
  dueDate: DataTypes.DATEONLY,
})

// Deleting a user deletes their projects, and deleting a project deletes its tasks.
const owned = (name) => ({ foreignKey: { name, allowNull: false }, onDelete: 'CASCADE' })
User.hasMany(Project, owned('userId'))
Project.belongsTo(User, owned('userId'))
Project.hasMany(Task, owned('projectId'))
Task.belongsTo(Project, owned('projectId'))
