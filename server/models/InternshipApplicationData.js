import mongoose from "mongoose";

const InternshipApplicationSchema = new mongoose.Schema({
    internshipId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Internships",
        required: true,
    },
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",  // singular, matching model registration
        required: true,
    },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending",
    },
    appliedAt: {
        type: Date,
        default: Date.now,
    },
});

// Optional: Ensure a student can apply only once per internship
InternshipApplicationSchema.index({ internshipId: 1, studentId: 1 }, { unique: true });

const InternshipApplicationData = mongoose.model("InternshipApplication", InternshipApplicationSchema);

export default InternshipApplicationData;
