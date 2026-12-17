import { Router } from 'express'
import { JobController } from '../controllers/jobs.js'
import { validateJob, validatePartialJob } from '../schemas/jobs.js'

export const jobsRouter = Router()

function validateCreate(req, res, next) {
  const result = validateJob(req.body)
  if (!result.success) {
    return res.status(400).json({
      error: 'Invalid request',
      details: result.error.issues,
    })
  }
  req.body = result.data
  return next()
}

function validatePartial(req, res, next) {
  const result = validatePartialJob(req.body)
  if (!result.success) {
    return res.status(400).json({
      error: 'Invalid request',
      details: result.error.issues,
    })
  }
  req.body = result.data
  return next()
}

jobsRouter.get('/', JobController.getAll)
jobsRouter.get('/:id', JobController.getById)
jobsRouter.post('/', validateCreate, JobController.create)
jobsRouter.put('/:id', validateCreate, JobController.update)
jobsRouter.patch('/:id', validatePartial, JobController.partialUpdate)
jobsRouter.delete('/:id', JobController.delete)
