import validator from 'validator';
import bcrypt from 'bcrypt';
import { v2 as cloudinary } from "cloudinary";
import doctorModel from '../models/doctorModel.js';
import jwt from 'jsonwebtoken'
import appointmentModel from '../models/appointmentModel.js';
import userModel from '../models/userModel.js';

// API for adding doctor
const addDoctor = async (req, res) => {
    try {
        const { name, email, password, speciality, degree, experience, about, fees, address } = req.body;
        const imageFile = req.file;

        if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address || !imageFile) {
            return res.json({
                success: false,
                message: "Missing Details or Image"
            });
        }

        // Validate email format
        if (!validator.isEmail(email)) {
            return res.json({
                success: false,
                message: "Please enter a valid email"
            });
        }

        // Validate password length
        if (password.length < 8) {
            return res.json({
                success: false,
                message: "Please enter a strong password"
            });
        }

        // Hash the doctor's password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Upload image to Cloudinary
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" });
        const imageUrl = imageUpload.secure_url;

        // Create the doctor data object
        const doctorData = {
            name,
            email,
            image: imageUrl,
            password: hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            address: JSON.parse(address),
            date: Date.now()
        };

        // Save the new doctor to the database
        const newDoctor = new doctorModel(doctorData);
        await newDoctor.save();

        // Send success response
        res.json({
            success: true,
            message: "Doctor Added"
        });

    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message || "An error occurred while adding the doctor"
        });
    }


};

//API For admin Login
const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email + password, process.env.JWT_SECRET)
            res.json({
                success: true, token
            })
        } else {
            res.json({
                success: false,
                message: "invalid creditials"
            })
        }
    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message || "An error occurred while adding the doctor"
        });
    }
}

//API to get doctors list for admin panel
const allDoctors = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select('-password')
        res.json({
            success: true,
            doctors
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        });
    }
}

//API to get all components list

const appointmentAdmin = async (req, res) => {
    try {
        const appointments = await appointmentModel.find({})
        res.json({
            success: true,
            appointments
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


//api for admin appointment cancel
const appointmentCancel = async (req, res) => {
    try {
        const { appointmentId } = req.body
        const appointmentData = await appointmentModel.findById(appointmentId)
        await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })
        //releasing doctor slot

        const { docId, slotDate, slotTime } = appointmentData
        const doctorData = await doctorModel.findById(docId)
        let slot_booked = doctorData.slot_booked;
        slot_booked[slotDate] = slot_booked[slotDate].filter(e => e !== slotTime)
        await doctorModel.findByIdAndUpdate(docId, { slot_booked })
        res.json({
            success: true,
            message: "Appointment Cancelled"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
//api for get dashboard data for adminpanel
const adminDashboard = async (req, res) => {
    try {
        const doctors = await doctorModel.find({})
        const users = await userModel.find({})
        const appointments = await appointmentModel.find({})

        const dashData = {
            doctors: doctors.length,
            appointments: appointments.length,
            patient: users.length,
            latestAppointments: appointments.reverse().slice(0, 5)


        }
        res.json({
            success: true,
            dashData
        })
    } catch (error) {
        console.log(error);
        res.json({
            success: false,
            message: error.message
        })

    }
}

export { addDoctor, loginAdmin, allDoctors, appointmentAdmin, appointmentCancel, adminDashboard, };
