import { randomUUID } from 'node:crypto'
import { DEFAULTS } from '../config.js'
import initialJobs from '../data/jobs.json' with { type: 'json' }

const jobs = structuredClone(initialJobs)

export class JobModel {
  static async getAll({
    text,
    title,
    type,
    level,
    technology,
    limit = DEFAULTS.LIMIT_PAGINATION,
    offset = DEFAULTS.LIMIT_OFFSET,
  } = {}) {
    let filteredJobs = jobs

    if (text) {
      const searchTerm = text.toLowerCase()
      filteredJobs = filteredJobs.filter(
        (job) =>
          job.titulo.toLowerCase().includes(searchTerm) ||
          (job.descripcion || '').toLowerCase().includes(searchTerm) ||
          job.empresa.toLowerCase().includes(searchTerm)
      )
    }

    if (title) {
      const titleTerm = title.toLowerCase()
      filteredJobs = filteredJobs.filter((job) =>
        job.titulo.toLowerCase().includes(titleTerm)
      )
    }

    if (technology) {
      const techTerm = technology.toLowerCase()
      filteredJobs = filteredJobs.filter((job) =>
        job.data.technology.some((t) => t.toLowerCase() === techTerm)
      )
    }

    if (type) {
      const typeTerm = type.toLowerCase()
      filteredJobs = filteredJobs.filter(
        (job) => job.data.modalidad.toLowerCase() === typeTerm
      )
    }

    if (level) {
      const levelTerm = level.toLowerCase()
      filteredJobs = filteredJobs.filter(
        (job) => job.data.nivel.toLowerCase() === levelTerm
      )
    }

    const total = filteredJobs.length
    const limitNumber = Math.max(1, Number(limit) || DEFAULTS.LIMIT_PAGINATION)
    const offsetNumber = Math.max(0, Number(offset) || DEFAULTS.LIMIT_OFFSET)
    const data = filteredJobs.slice(offsetNumber, offsetNumber + limitNumber)

    return { data, total, limit: limitNumber, offset: offsetNumber }
  }

  static async getById(id) {
    return jobs.find((job) => job.id === id) ?? null
  }

  static async create({ titulo, empresa, ubicacion, descripcion = '', data }) {
    const newJob = {
      id: randomUUID(),
      titulo,
      empresa,
      ubicacion,
      descripcion,
      data,
    }

    jobs.push(newJob)
    return newJob
  }

  static async update(id, input) {
    const index = jobs.findIndex((job) => job.id === id)
    if (index === -1) return null

    const updatedJob = {
      id,
      descripcion: '',
      ...input,
    }
    jobs[index] = updatedJob
    return updatedJob
  }

  static async partialUpdate(id, input) {
    const index = jobs.findIndex((job) => job.id === id)
    if (index === -1) return null

    const current = jobs[index]
    const updatedJob = {
      ...current,
      ...input,
      data: input.data ? { ...current.data, ...input.data } : current.data,
    }
    jobs[index] = updatedJob
    return updatedJob
  }

  static async delete(id) {
    const index = jobs.findIndex((job) => job.id === id)
    if (index === -1) return false

    jobs.splice(index, 1)
    return true
  }
}
