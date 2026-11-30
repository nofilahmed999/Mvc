import express from 'express'
import { getAllUsers, updateUser,deleteUser } from '../controllers/userController.js'

const userRoutes = express.Router()

userRoutes.get("/", getAllUsers)
userRoutes.put("/:id", updateUser)
userRoutes.delete("/:id", deleteUser)

export default userRoutes