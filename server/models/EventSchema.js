import mongoose from "mongoose";

// Main Event Schema
const EventSchema = new mongoose.Schema({
    // Basic Information
    title: { type: String, required: true, trim: true },
    category: {
        type: String,
        required: true,
        enum: ['Career', 'Workshop', 'Academic', 'Social', 'Other']
    },
    description: { type: String, required: true },
    additionalInfo: { type: String },

    // Schedule
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    startTime: {
        type: String,
        required: true,
        match: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/
    },
    endTime: {
        type: String,
        match: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/
    },

    // Location
    locationType: {
        type: String,
        required: true,
        enum: ['onsite', 'hybrid', 'online']
    },
    venue: { type: String },

    // Organizer
    organizer: { type: String, required: true }, // Organizer name/dept
    // Audience
    audience: {
        type: String,
        enum: ['Students', 'Alumni', 'Faculty', 'Public', 'Mixed'],
        default: 'Students'
    },
    alumni: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Alumni',  // Adjust to your actual Alumni model name
    }],

    // Registration
    contactEmail: { type: String, lowercase: true },

    // Status
    status: {
        type: String,
        required: true,
        enum: ['Pending', 'Approved', 'Upcoming', 'Ongoing', 'Completed', 'Cancelled', 'Postponed'],
        default: 'Approved'
    },

    // Metadata
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Faculty',
        required: true
    },
    lastModifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty' },

}, { timestamps: true });

// Indexes for better query performance
EventSchema.index({ startDate: 1, status: 1 });
EventSchema.index({ category: 1, status: 1 });
EventSchema.index({ organizerId: 1, createdAt: -1 });
EventSchema.index({ createdBy: 1, status: 1 });

const EventData = mongoose.model("Event", EventSchema);
export default EventData;
