import bcrypt from "bcryptjs";
import { RequestHandler } from "express";
import User from "models/user.model";

export const store: RequestHandler = async (req, res) => {
  try {
    const password = process.env.DEFAULT_PASSWORD!;
    const salt = await bcrypt.genSalt();
    const hashPassword = await bcrypt.hash(password, salt);

    await User.create({
      ...req.body,
      password: hashPassword,
    });

    return res.status(201).json({ message: res.__("message.create_success") });
  } catch (error) {
    console.log(error);

    return res.status(500).json({ message: res.__("message.create_fail") });
  }
};

export const update: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: res.__("message.not_found") });

    await user.update(req.body);

    return res.status(200).json({ message: res.__("message.update_success") });
  } catch (error) {
    return res.status(500).json({ message: res.__("message.update_fail") });
  }
};

export const destroy: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: res.__("message.not_found") });

    await user.destroy();

    return res.status(200).json({ message: res.__("message.delete_success") });
  } catch (error) {
    return res.status(500).json({ message: res.__("message.delete_fail") });
  }
};
