import mongoose from "mongoose";

const MentorshipRequestSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true,
    },
    alumniId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Alumni",
        required: true,
    },
    status: {
        type: String,
        enum: ["pending", "accepted", "rejected", "cancelled"],
        default: "pending",
    },
    requestDate: {
        type: Date,
        default: Date.now,
    },
    responseDate: {
        type: Date,
    },
    active: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

const MentorshipRequest = mongoose.model("MentorshipRequest", MentorshipRequestSchema);
export default MentorshipRequest;
