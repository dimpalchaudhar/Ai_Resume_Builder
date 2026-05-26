import express from 'express';
import { generateAIResponse } from '../Services/ollamaService.js';

const router = express.Router();

router.post('/enhance', async (req, res) => {
  try {
    const text = String(req.body?.content ?? req.body?.text ?? '').trim();
    const section = String(req.body?.section ?? '').trim();

    if (!text) {
      return res.status(400).json({
        success: false,
        message: 'Content is required for AI enhancement',
      });
    }

    const sectionHintMap = {
      summary: 'professional summary',
      'experience.highlights': 'work experience bullets',
      'education.details': 'education details',
      'projects.description': 'project description',
    };

    const sectionLabel = sectionHintMap[section] ?? 'resume content';

    const prompt = `Rewrite the following ${sectionLabel} so it sounds polished, concise, and ATS friendly.
Keep the original meaning, improve clarity and impact, and return only the rewritten text.

${text}`;

    const enhancedContent = await generateAIResponse(prompt);

    res.json({
      success: true,
      enhancedContent,
      result: enhancedContent,
    });
  } catch (error) {
    console.error('AI enhancement error:', error);

    res.status(500).json({
      success: false,
      message: error.message || 'AI enhancement failed',
    });
  }
});

export default router;
