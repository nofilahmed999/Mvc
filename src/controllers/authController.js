import User from "../model/userModel.js";
import { errRes, successRes } from "../utils/resHandler.js";

const signup = async (req, res) => {
    try {
        const body = req.body;
        console.log("request me body a gye hai ", body);

        // Bulk array case
        if (Array.isArray(body)) {
            if (body.length === 0) {
                return errRes(400, false, res, "Users array cannot be empty");
            }

            const hasInvalidUser = body.some((u) => !u.email || !u.password);
            if (hasInvalidUser) {
                return errRes(400, false, res, "Please fill all fields");
            }

            // Note: insertMany skips schema pre('save') hooks; hash passwords here if your model hashes in pre('save')
            const createdUsers = await User.insertMany(body, { ordered: false });
            return successRes(201, true, res, `${createdUsers.length} users signup successfully`);
        }

        // Single user case (tumhara existing flow)
        if (!body.email || !body.password) {
            return errRes(400, false, res, "Please fill all fields");
        }

        const user = new User(body);
        await user.save();

        return successRes(200, true, res, "User signup successfully");
    } catch (error) {
        return errRes(400, false, res, error.message);
    }
};

const login = (req, res) => {};

export { signup, login };