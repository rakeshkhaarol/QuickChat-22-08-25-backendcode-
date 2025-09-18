import cloudnary from "../lib/Cloudnary.js";
import { generateToken } from "../lib/Utils.js"
import User from "../models/User.js"
import bcrypt from "bcryptjs";

// SIGNUP
export const signUp = async (req, res) => {
    const { fullName, email, password, bio } = req.body;

    try {
        if (!fullName || !password || !email || !bio) {
            return res.json({ success: false, message: "Missing Some Details.." })
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.json({ success: false, message: "Account Already Exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt); // ✅ fixed typo

        const newUser = await User.create({
            fullName,
            email,
            password: hashedPassword,
            bio
        });

        const token = generateToken(newUser._id);
        res.json({ success: true, userData: newUser, token, message: "Account created successfully" });

    } catch (err) {
        res.json({ success: false, message: err.message });
    }
};


// LOGIN
export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userData = await User.findOne({ email });

        if (!userData) {
            return res.json({ success: false, message: "User not found" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, userData.password);
        if (!isPasswordCorrect) {
            return res.json({ success: false, message: "Invalid Credentials" });
        }

        const token = generateToken(userData._id);
        res.json({ success: true, userData, token, message: "Login successfully" });

    } catch (err) {
        console.log(err);
        res.json({ success: false, message: err.message });
    }
};


// UPDATE PROFILE
export const updateProfile = async (req, res) => {
  try {
    const { profilePic, fullName, bio } = req.body;
    const userId = req.user._id;

    let updatedUser;

    if (profilePic) {
      const upload = await cloudnary.uploader.upload(profilePic, {
        folder: "profiles", // optional, folder name
      });
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { profilePic: upload.secure_url, bio, fullName },
        { new: true }
      );
    } else {
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { bio, fullName },
        { new: true }
      );
    }

    res.json({ success: true, user: updatedUser });
  } catch (err) {
    console.error("Update Profile Error:", err);
    res
      .status(500)
      .json({ success: false, message: "Profile update failed", error: err.message });
  }
};






// import Cloudnary from "../lib/Cloudnary.js";
// import { generateToken } from "../lib/Utils.js"
// import User from "../models/User.js"
// import bcrypt from "bcryptjs";


// export const signUp = async (req, res) => {
//     const { fullName, email, password, bio } = req.body;

//     try {
//         if (!fullName || !password || !email || !bio) {
//             return res.json({ success: false, message: "Missing Some Details.." })

//         }
//         const user = await User.findOne({ email })

//         if (user) {
//             return res.json({ success: false, message: "Account Already Exists" })
//         }

//         const salt = await bcrypt.genSalt(10);
//         const heshedPassword = await bcrypt.hash(password, salt)



//         const newUser = await User.create({
//             fullName, email, password: heshedPassword, bio
//         })

//         const token = generateToken(newUser._id)
//         res.json({ success: true, userData: newUser, token, message: "account create successfully" })
//     } catch (err) {
//         res.json({ success: false, message: err.message })
//     }
// }


// //contoller to user LOGIN
// export const Login = async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const userData = await User.findOne({ email })

//         const isPasswordCorrent = await bcrypt.compare(password, userData.password)

//         if (!isPasswordCorrent) {
//             return res.json({ success: false, message: "Invalid Credentials" })
//         }
//         const token = generateToken(userData._id)
//         res.json({ success: true, userData, token, message: "login successfully" })

//     } catch (err) {
//         console.log(err)
//     }
// }


// //update user profile details
// export const updateProfile = async (req, res) => {
//     try {
//         const { profilePic, fullName, bio } = req.body;

//         const userId = req.user._id

//         let updatedUser

//         if (profilePic) {
//             updatedUser = await User.findByIdAndUpdate(userId, { bio, fullName }, { new: true });
//         } else {
//             const upload = await Cloudnary.uploader.upload(profilePic)
//             updatedUser = await User.findByIdAndUpdate(userId, { profilePic: upload.sucure_url, bio, fullName }, { new: true })
//         }
//         res.json({ success: true, user: updatedUser })

//     } catch (err) {
//         console.log(err)
//         res.json({ success: false, message: err.message })
//     }
// }