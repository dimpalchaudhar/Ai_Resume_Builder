import mongoose from 'mongoose'
import Resume from '../models/resumeModel.js'
import {
  createResume as createLocalResume,
  deleteResume as deleteLocalResume,
  findResumeById as findLocalResumeById,
  findResumesByUserId as findLocalResumesByUserId,
  listResumes as listLocalResumes,
  updateResume as updateLocalResume,
} from '../storage/devStore.js'
import { isUsingFallbackStorage } from '../config/storageMode.js'

function getResumeData(payload = {}) {
  if (payload.resumeData && typeof payload.resumeData === 'object') {
    return payload.resumeData
  }

  const { userId, guestId, ownerId, id, _id, ...resumeData } = payload
  return resumeData
}

function resolveOwnerId(req, payload = {}) {
  return req.user?.id || payload.userId || payload.ownerId || payload.guestId || null
}

function resolveRequiredFields(payload = {}) {
  const source = payload.resumeData && typeof payload.resumeData === 'object' ? payload.resumeData : payload
  return {
    fullName: source.personal?.fullName || source.personalInfo?.name || source.fullName || '',
    email: source.personal?.email || source.email || '',
    phone: source.personal?.phone || source.phone || '',
    role: source.personal?.role || source.role || '',
  }
}

function buildCreatePayload(req) {
  const payload = req.body ?? {}
  const resumeData = getResumeData(payload)
  const ownerId = resolveOwnerId(req, payload)
  const requiredFields = resolveRequiredFields(payload)

  return {
    ownerId,
    resumeData,
    requiredFields,
  }
}

function buildResumeResponse(resume) {
  if (!resume) {
    return null
  }

  const plain = resume.toJSON ? resume.toJSON() : resume
  return {
    ...plain,
    data: plain.data ?? {},
  }
}

export async function listResumes(req, res, next) {
  try {
    const ownerId = req.query.userId || req.user?.id || null
    const resumes = isUsingFallbackStorage()
      ? await listLocalResumes(ownerId)
      : await Resume.find(ownerId ? { userId: ownerId } : {}).sort({ createdAt: -1 })

    res.json({
      success: true,
      resumes: resumes.map(buildResumeResponse),
    })
  } catch (error) {
    next(error)
  }
}

export async function getResumeById(req, res, next) {
  try {
    const { id } = req.params

    if (isUsingFallbackStorage()) {
      const resume = await findLocalResumeById(id)

      if (resume) {
        return res.json({
          success: true,
          resume: buildResumeResponse(resume),
        })
      }

      const resumes = await findLocalResumesByUserId(id)
      return res.json({
        success: true,
        resumes: resumes.map(buildResumeResponse),
      })
    }

    if (mongoose.isValidObjectId(id)) {
      const resume = await Resume.findById(id)

      if (resume) {
        return res.json({
          success: true,
          resume: buildResumeResponse(resume),
        })
      }
    }

    const resumes = await Resume.find({ userId: id }).sort({ createdAt: -1 })
    res.json({
      success: true,
      resumes: resumes.map(buildResumeResponse),
    })
  } catch (error) {
    next(error)
  }
}

export async function createResume(req, res, next) {
  try {
    const { ownerId, resumeData, requiredFields } = buildCreatePayload(req)

    if (!ownerId) {
      return res.status(400).json({
        success: false,
        message: 'A userId, guestId, or authenticated user id is required.',
      })
    }

    const { fullName, email, phone, role } = requiredFields

    if (!fullName || !email || !phone || !role) {
      return res.status(400).json({
        success: false,
        message: 'fullName, email, phone, and role are required.',
      })
    }

    const existingResumeId = req.body?._id || req.body?.id || req.body?.resumeId || req.body?.resumeData?._id
    const resumePayload = {
      userId: ownerId,
      fullName,
      email,
      phone,
      role,
      data: resumeData,
    }

    if (isUsingFallbackStorage()) {
      const existingResume =
        existingResumeId && (await findLocalResumeById(existingResumeId))

      if (existingResume) {
        const updatedResume = await updateLocalResume(existingResumeId, resumePayload)

        return res.status(200).json({
          success: true,
          message: 'Resume updated successfully',
          resume: buildResumeResponse(updatedResume),
          resumes: (await findLocalResumesByUserId(ownerId)).map(buildResumeResponse),
        })
      }

      const createdResume = await createLocalResume(resumePayload)
      const resumes = await findLocalResumesByUserId(ownerId)

      return res.status(201).json({
        success: true,
        message: 'Resume saved successfully',
        resume: buildResumeResponse(createdResume),
        resumes: resumes.map(buildResumeResponse),
      })
    }

    if (existingResumeId && mongoose.isValidObjectId(existingResumeId)) {
      const updatedResume = await Resume.findByIdAndUpdate(
        existingResumeId,
        { $set: resumePayload },
        { new: true, runValidators: true }
      )

      if (!updatedResume) {
        return res.status(404).json({ success: false, message: 'Resume not found' })
      }

      return res.status(200).json({
        success: true,
        message: 'Resume updated successfully',
        resume: buildResumeResponse(updatedResume),
        resumes: (await Resume.find({ userId: ownerId }).sort({ createdAt: -1 })).map(buildResumeResponse),
      })
    }

    const createdResume = await Resume.create(resumePayload)
    const resumes = await Resume.find({ userId: ownerId }).sort({ createdAt: -1 })

    res.status(201).json({
      success: true,
      message: 'Resume saved successfully',
      resume: buildResumeResponse(createdResume),
      resumes: resumes.map(buildResumeResponse),
    })
  } catch (error) {
    next(error)
  }
}

export async function updateResume(req, res, next) {
  try {
    const { id } = req.params

    if (isUsingFallbackStorage()) {
      const payload = req.body ?? {}
      const resumeData = getResumeData(payload)
      const { fullName, email, phone, role } = resolveRequiredFields(payload)
      const ownerId = resolveOwnerId(req, payload)
      const updateSet = {
        fullName,
        email,
        phone,
        role,
        data: resumeData,
      }

      if (ownerId) {
        updateSet.userId = ownerId
      }

      const updatedResume = await updateLocalResume(id, updateSet)

      if (!updatedResume) {
        return res.status(404).json({ success: false, message: 'Resume not found' })
      }

      return res.json({
        success: true,
        message: 'Resume updated successfully',
        resume: buildResumeResponse(updatedResume),
      })
    }

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid resume id' })
    }

    const payload = req.body ?? {}
    const resumeData = getResumeData(payload)
    const { fullName, email, phone, role } = resolveRequiredFields(payload)
    const ownerId = resolveOwnerId(req, payload)
    const updateSet = {
      fullName,
      email,
      phone,
      role,
      data: resumeData,
    }

    if (ownerId) {
      updateSet.userId = ownerId
    }

    const updatedResume = await Resume.findByIdAndUpdate(
      id,
      {
        $set: updateSet,
      },
      { new: true, runValidators: true }
    )

    if (!updatedResume) {
      return res.status(404).json({ success: false, message: 'Resume not found' })
    }

    res.json({
      success: true,
      message: 'Resume updated successfully',
      resume: buildResumeResponse(updatedResume),
    })
  } catch (error) {
    next(error)
  }
}

export async function deleteResume(req, res, next) {
  try {
    const { id } = req.params

    if (isUsingFallbackStorage()) {
      const deletedResume = await deleteLocalResume(id)

      if (!deletedResume) {
        return res.status(404).json({ success: false, message: 'Resume not found' })
      }

      return res.json({
        success: true,
        message: 'Resume deleted successfully',
      })
    }

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid resume id' })
    }

    const deletedResume = await Resume.findByIdAndDelete(id)

    if (!deletedResume) {
      return res.status(404).json({ success: false, message: 'Resume not found' })
    }

    res.json({
      success: true,
      message: 'Resume deleted successfully',
    })
  } catch (error) {
    next(error)
  }
}
