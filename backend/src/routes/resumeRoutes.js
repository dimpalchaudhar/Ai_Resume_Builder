import express from 'express'
import { optionalAuth } from '../middleware/optionalAuth.js'
import {
  createResume,
  deleteResume,
  getResumeById,
  listResumes,
  updateResume,
} from '../controllers/resumeController.js'

const router = express.Router()

router.use(optionalAuth)

router.get('/save', listResumes)
router.post('/save', createResume)

router.get('/', listResumes)
router.post('/', createResume)
router.get('/:id', getResumeById)
router.put('/:id', updateResume)
router.delete('/:id', deleteResume)

export default router
