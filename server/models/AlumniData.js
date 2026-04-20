import mongoose from "mongoose";

const ExperienceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    start: { type: String, required: true },
    end: { type: String },
    location: { type: String },
    summary: { type: String }
});

const ProjectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    tech: [{ type: String }]
});

const MentorshipSchema = new mongoose.Schema({
    status: { type: String },
    menteesCount: { type: Number, default: 0 },
    specialties: [{ type: String }]
});

const LinksSchema = new mongoose.Schema({
    linkedin: { type: String, match: /^https?:\/\/.+/ },
    github: { type: String, match: /^https?:\/\/.+/ },
    portfolio: { type: String, match: /^https?:\/\/.+/ },
    twitter: { type: String }
});

const AlumniProfileSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    password: { type: String, required: true },

    academic: {
        graduationYear: { type: String },
        degree: { type: String },
        minor: { type: String },
        university: { type: String },
        gpa: { type: String }
    },

    professional: {
        currentRole: { type: String },
        company: { type: String },
        location: { type: String },
        yearsOfExperience: { type: String },
        industry: { type: String }
    },

    experience: [ExperienceSchema], // Optional: list of job experiences
    skills: {
        programming: [{ type: String }],
        technical: [{ type: String }],
        soft: [{ type: String }]
    },
    projects: [ProjectSchema], // Notable projects

    mentorship: MentorshipSchema, // Status, mentee count, specialties

    links: LinksSchema, // Social & portfolio links

    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
    profileComplete: { type: Boolean, default: false }
}, { timestamps: true });

const AlumniData = mongoose.model("Alumni", AlumniProfileSchema);
export default AlumniData;
