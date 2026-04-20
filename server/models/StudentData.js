import mongoose from "mongoose";

const AcademicInfoSchema = new mongoose.Schema({
    year: { type: String },           // "3rd Year", "Final Year", etc.
    major: { type: String },
    minor: { type: String },
    grad: { type: String },           // "May 2025"
    hs: { type: String },             // High school name
    hsGpa: { type: String },
});

const ProgressSchema = new mongoose.Schema({
    gpa: { type: String },
    completed: { type: String },      // Credits completed
    required: { type: String },       // Credits required
    progress: { type: String },       // Percentage string, e.g. "58%"
});

const MentorshipSchema = new mongoose.Schema({
    goals: { type: String },     // "Improve coding skills, ..."
    areas: { type: String },     // "Software Development, ..."
    // You may add mentor reference, status, etc. if you store mentor info
});

const SocialSchema = new mongoose.Schema({
    linkedin: { type: String, match: /^https?:\/\/.+/ },
    github: { type: String, match: /^https?:\/\/.+/ },
    portfolio: { type: String, match: /^https?:\/\/.+/ },
    twitter: { type: String, match: /^https?:\/\/.+/ },
});

const StudentProfileSchema = new mongoose.Schema({
    // Personal info
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },

    // Academic info
    academic: AcademicInfoSchema,           // current year, major, minor, grad, hs, hsGpa
    progress: ProgressSchema,               // gpa, completed, required, progress

    // Skills & Projects
    skills: [{ type: String }],             // e.g. ["Python", "Java", ...]
    projects: [{ type: String }],           // e.g. ["AI-powered Study Assistant App", ...]

    // Mentorship goals
    mentorship: MentorshipSchema,

    // Social accounts
    social: SocialSchema,

    // Backend/integration
    password: { type: String, required: true },
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Faculty' },
    profileComplete: { type: Boolean, default: false },
}, { timestamps: true });

const StudentData = mongoose.model("Student", StudentProfileSchema);
export default StudentData;
