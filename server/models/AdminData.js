import mongoose from "mongoose";
import bcrypt from 'bcrypt';
const adminSchema = new mongoose.Schema({
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        mobile: { type: String, required: true, unique: true },
        adminKey: { type: String, required: true },
        password: {type: String, required: true}
    }, 
    { timestamps: true }
);

// In schema pre-save hook
// adminSchema.pre('save', async function(next) {
//   if (this.isModified('password')) {
//     this.password = await bcrypt.hash(this.password, 10);
//   }
//   next();
// });


const AdminData = mongoose.model("Admin", adminSchema);

export default AdminData;