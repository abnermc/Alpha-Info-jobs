import { DEFAULTS } from '../config.js'
import { JobModel } from '../models/job.js'

export class JobController {
  static async getAll(req, res) {
    const {
      text,
      title,
      type,
      level,
      technology,
      limit = DEFAULTS.LIMIT_PAGINATION,
      offset = DEFAULTS.LIMIT_OFFSET,
    } = req.query

    const result = await JobModel.getAll({
      text,
      title,
      type,
      level,
      technology,
      limit,
      offset,
    })

    return res.json(result)
  }

  static async getById(req, res) {
    const { id } = req.params
    const job = await JobModel.getById(id)

    if (!job) {
      return res.status(404).json({ error: 'Job not found' })
    }

    return res.json(job)
  }

  static async create(req, res) {
    const { titulo, empresa, ubicacion, descripcion, data } = req.body
    const newJob = await JobModel.create({
      titulo,
      empresa,
      ubicacion,
      descripcion,
      data,
    })

    return res.status(201).json(newJob)
  }

  static async update(req, res) {
    const { id } = req.params
    const updatedJob = await JobModel.update(id, req.body)

    if (!updatedJob) {
      return res.status(404).json({ error: 'Job not found' })
    }

    return res.json(updatedJob)
  }

  static async partialUpdate(req, res) {
    const { id } = req.params
    const updatedJob = await JobModel.partialUpdate(id, req.body)

    if (!updatedJob) {
      return res.status(404).json({ error: 'Job not found' })
    }

    return res.json(updatedJob)
  }

  static async delete(req, res) {
    const { id } = req.params
    const deleted = await JobModel.delete(id)

    if (!deleted) {
      return res.status(404).json({ error: 'Job not found' })
    }

    return res.status(204).send()
  }
}
