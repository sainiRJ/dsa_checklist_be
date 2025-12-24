import mongoose from 'mongoose';

const subtopicSchema = new mongoose.Schema({
  name: { type: String, required: true },
  leetcodeLink: String,
  youtubeLink: String,
  articleLink: String,
  level: { type: String, enum: ['EASY', 'MEDIUM', 'HARD'], required: true },
  status: { type: String, enum: ['Done', 'Pending'], default: 'Pending' },
  completed: { type: Boolean, default: false }
});

const topicSchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, enum: ['Done', 'Pending'], default: 'Pending' },
  subtopics: [subtopicSchema],
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, {
  timestamps: true
});

export default mongoose.model('Topic', topicSchema);

