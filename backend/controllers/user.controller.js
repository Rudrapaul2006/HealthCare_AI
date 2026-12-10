import jwt from "jsonwebtoken";
import { userModel } from "../models/user.model.js";

const getCookieOptions = (includeMaxAge = true) => {
  const isProd = process.env.NODE_ENV === "production";
  const opts = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
  };
  if (includeMaxAge) {
    opts.maxAge = 7 * 24 * 60 * 60 * 1000;
  }
  return opts;
};


const createAuthToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

const sendAuthResponse = (res, statusCode, message, user) => {
  const token = createAuthToken(user._id);
  res.cookie("token", token, getCookieOptions());
  return res.status(statusCode).json({
    success: true,
    message,
    user,
    token,
  });
};

//Register a new user
//Route   POST ../api/user/register
export let registerUser = async (req, res) => {
  try {
    let { name, email, avatar } = req.body

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Please provide your name and email",
      })
    }

    const normalizedEmail = email.trim().toLowerCase()
    let existingUser = await userModel.findOne({ email: normalizedEmail })

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists. Please sign in.",
      })
    }

    let newUser = await userModel.create({
      name: name.trim(),
      email: normalizedEmail,
      avatar: avatar || null,
    })

    return sendAuthResponse(
      res,
      201,
      "Account created successfully! Welcome to HealthcareAI",
      newUser
    )

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error during registration.",
    })
  }
}

//Login existing user
//Route   POST ../api/user/login
export let loginUser = async (req, res) => {
  try {
    let { email } = req.body

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Please provide email",
      })
    }

    const normalizedEmail = email.trim().toLowerCase()
    let user = await userModel.findOne({ email: normalizedEmail })

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "No account found with this email. Please sign up first.",
      })
    }

    return sendAuthResponse(res, 200, "User logged in successfully", user)

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error during login",
    })
  }
}

//Logout user 
//Route   GET ../api/user/logout
export let logoutUser = async (req, res) => {
  try {
    let user = req.user;
    if (!user) {
      return res.status(400).json({
        message: "user not found",
        success: false
      })
    }

    res.clearCookie("token", getCookieOptions(false))

    return res.status(200).json({
      success: true,
      message: `${user.name || "User"} logged out successfully`,
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error during logout",
    })
  }
}

//Get user / profile :
//Route   GET ../api/user/getuser
export let getUser = async (req, res) => {
  try {
    let user = req.user
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false
      })
    }

    return res.status(200).json({
      success: true,
      user
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error in get user api",
    })
  }
}

export let getProfile = getUser;

// Google Auth :
// Route   POST ../api/user/google-auth
export let googleAuth = async (req, res) => {
  try {
    let { name, email, avatar } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    let user = await userModel.findOne({ email: normalizedEmail });
    if (!user) {
      user = await userModel.create({
        name: (name && name.trim()) || "User",
        email: normalizedEmail,
        avatar: avatar || null,
      });
    }

    return sendAuthResponse(res, 200, "Google authentication successful", user);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error during Google auth",
    });
  }
};

// Update user profile :
// Route   PUT ../api/user/update-profile
export let updateProfile = async (req, res) => {
  try {
    let userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    let { name, phoneNo } = req.body;
    if (!name || typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Name cannot be empty",
      });
    }

    let cleanedPhone =
      typeof phoneNo === "string" && phoneNo.trim() !== ""
        ? phoneNo.trim()
        : null;

    let updatedUser = await userModel.findByIdAndUpdate(
      userId,
      {
        $set: {
          name: name.trim(),
          phoneNo: cleanedPhone,
        },
      },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update profile",
    });
  }
};