import User from "../model/userModel.js";
import { errRes, successRes } from "../utils/resHandler.js";
const getAllUsers = async (req, res) => {
    try {
        const page = Math.max(1, parseInt(req.query.page, 10) || 1);
        const limit = Math.max(1, parseInt(req.query.limit, 10) || 6);
        const sort = parseInt(req.query.sort, 10) === -1 ? -1 : 1;

        const skip = (page - 1) * limit;

        const [users, totalUsers] = await Promise.all([
            User.find().sort({ _id: sort }).skip(skip).limit(limit),
            User.countDocuments(),
        ]);

        const totalPages = Math.max(1, Math.ceil(totalUsers / limit));

        return res.status(200).json({
            status: true,
            message: "Users fetched successfully",
            data: {
                users,
                totalUsers,
                totalPages,
                currentPage: page,
            },
        });
    } catch (error) {
        return res.status(400).json({
            status: false,
            message: error.message,
        });
    }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return errRes(404, false, res, "User not found");
    }

    return successRes(200, true, res, "User updated successfully", updatedUser);

  } catch (error) {
    return errRes(400, false, res, error.message);
  }
};
const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const findUser = await User.findByIdAndDelete(id);

    if (!findUser) {
      return errRes(404, false, res, "User not found");
    }

    return successRes(200, true, res, "User deleted successfully!", findUser);
  } catch (error) {
    return errRes(400, false, res, error.message);
  }
};

export { getAllUsers, updateUser,deleteUser };
