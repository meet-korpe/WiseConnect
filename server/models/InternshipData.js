import mongoose from "mongoose";

const InternshipDataDetails = new mongoose.Schema({
    positionTitle: {
        type: String,
        required: true,
        trim: true
    },
    company: {
        type: String,
        required: true,
        trim: true
    },
    locationType: { // remote, hybrid, onsite
        type: String,
        required: true,
        enum: ['remote', 'hybrid', 'onsite']
    },
    cityState: {
        type: String,
        trim: true,
        default: ''
    },
    duration: { // e.g., '1-month', '3-months', etc.
        type: String,
        required: true,
        enum: ['1-month', '2-months', '3-months', '6-months', '1-year']
    },
    startDate: { 
        type: Date, 
        default: '' 
    },
    endDate: { 
        type: Date, 
        default: '' 
    },
    applicationDeadline: { 
        type: Date, 
        required: true 
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    requirements: {
        type: String,
        trim: true,
        default: ''
    },
    preferredSkills: {
        type: String,
        trim: true,
        default: ''
    },
    compensationType: {
        type: String,
        enum: ['paid', 'unpaid', 'stipend', 'course-credit'],
        default: 'unpaid',
        required: false,
    },
    salaryRange: {
        type: String,
        trim: true,
        default: ''
    },
    additionalBenefits: {
        type: String,
        trim: true,
        default: ''
    },
    contactEmail: {
        type: String,
        trim: true,
        lowercase: true,
        default: ''
    },
    requiredDocuments: {
        type: [String], // Array of document strings e.g. ['Resume/CV', 'Cover Letter']
        enum: ['Resume/CV', 'Cover Letter', 'Transcript', 'Portfolio'],
        default: []
    },
    status: {
        type: String,
        enum: ['draft', 'posted', 'closed'],
        default: 'draft'
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Alumni',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Middleware to update updatedAt on save
InternshipDataDetails.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});


const InternshipData = mongoose.model("Internships", InternshipDataDetails);
export default InternshipData;
