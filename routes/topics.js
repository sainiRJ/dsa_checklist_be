import express from 'express';
import Topic from '../models/Topic.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const topics = await Topic.find({ userId: req.user.userId });
    res.json(topics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const topic = new Topic({ ...req.body, userId: req.user.userId });
    await topic.save();
    res.status(201).json(topic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', authenticate, async (req, res) => {
  try {
    const topic = await Topic.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      req.body,
      { new: true }
    );
    if (!topic) {
      return res.status(404).json({ message: 'Topic not found' });
    }
    res.json(topic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:topicId/subtopics/:subtopicId', authenticate, async (req, res) => {
  try {
    const topic = await Topic.findOne({ _id: req.params.topicId, userId: req.user.userId });
    if (!topic) {
      return res.status(404).json({ message: 'Topic not found' });
    }

    const subtopic = topic.subtopics.id(req.params.subtopicId);
    if (!subtopic) {
      return res.status(404).json({ message: 'Subtopic not found' });
    }

    Object.assign(subtopic, req.body);
    if (req.body.completed !== undefined) {
      subtopic.status = req.body.completed ? 'Done' : 'Pending';
    }

    await topic.save();
    res.json(topic);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

