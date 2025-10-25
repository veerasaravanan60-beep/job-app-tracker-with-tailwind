const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  company: { type: String, required: true },
  position: { type: String, required: true },
  appliedDate: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ['Applied','Under Review','Interview Scheduled','Offer Received','Rejected'],
    default: 'Applied'
  },
  interviewDate: { type: Date },
  contactPerson: { type: String },
  contactEmail: { type: String },
  jobSource: { type: String },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Application', ApplicationSchema);
