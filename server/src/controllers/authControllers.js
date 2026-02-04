import User from "../models/userModel.js";
import bcrypt from "bcrypt";

export const RegistrationController = async (req, res, next) => {
  try {
    const { fullname, phone, password, email } = req.body;

    if (!fullname || !phone || !password || !email) {
      const error = new Error("All Fields Required");
      error.statusCode = 400;
      return next(error);
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      const error = new Error("User Alrady Exists");
      error.statusCode = 403;
      return next(error);
    }

    const salt = await bcrypt.genSalt(10);

    const hashedPass = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      fullname,
      phone,
      password: hashedPass,
      email,
    });

    res.status(200).json({ message: "User Register Successfully" });
  } catch (error) {
    next(error);
  }
};

export const LoginController = async (req, res, next) => {
  try {
    const { password, email } = req.body;

    if (!password || !email) {
      const error = new Error("All Fields Required");
      error.statusCode = 400;
      return next(error);
    }

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      const error = new Error("User Not Exists");
      error.statusCode = 401;
      return next(error);
    }

     const isVerified = await bcrypt.compare(password, existingUser.password);

    if (!isVerified) {
      const error = new Error("Password not matched");
      error.statusCode = 402;
      return next(error);
    }

    res
      .status(200)
      .json({ message: "User Register Successfully", data: existingUser });
  } catch (error) {
    next(error);
  }
};
