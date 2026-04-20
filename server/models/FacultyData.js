import mongoose from "mongoose";

const ExperienceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    start: { type: String, required: true },
    end: { type: String },
    location: { type: String },
    summary: { type: String },
});

const MentorshipSchema = new mongoose.Schema({
    currentMentees: { type: Number, default: 0 },
    totalInterns: { type: Number, default: 0 },
    mentorRating: { type: Number, default: 0 },
    successRate: { type: String },
});

const AdminRoleSchema = new mongoose.Schema({
    roleTitle: { type: String },
    roleDept: { type: String },
    roleFocus: { type: String },
    roleSummary: { type: String },
    keyFunctions: [{ type: String }],
});

const LinksSchema = new mongoose.Schema({
    linkedin: { type: String, match: /^https?:\/\/.+/ },
    github: { type: String, match: /^https?:\/\/.+/ },
    researchProfile: { type: String, match: /^https?:\/\/.+/ },
    website: { type: String, match: /^https?:\/\/.+/ },
});

const FacultyProfileSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // Optional fields, filled by faculty on first login
  dob: { type: Date },
  gender: { type: String },
  address: { type: String },
  nationality: { type: String },
  experience: [ExperienceSchema],    // empty till user fills
  mentorship: MentorshipSchema,      // empty till user fills
  adminRole: AdminRoleSchema,        // empty till user fills
  skills: [String],                  // empty till user fills
  links: LinksSchema,                // empty till user fills
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  profileComplete: { type: Boolean, default: false }
}, { timestamps: true });

const FacultyData = mongoose.model("Faculty", FacultyProfileSchema);
export default FacultyData;