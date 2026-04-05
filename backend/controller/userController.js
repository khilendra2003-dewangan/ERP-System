import User from "../module/userModule.js"

export const createUser = async (req, res) => {
    try {
        const { name, email, password, role, phone, address } = req.body
        if (!name || !email || !password || !role || !phone || !address) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists" })
        }
        const user = await User.create({ name, email, password, role, phone, address })
        res.status(201).json({ success: true, user })
    } catch (error) {
        res.status(500).json({ success: false, error: error.message })
    }
}
export const getUser = async (req, res) => {
    try {
        const user = await User.find()
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        res.status(200).json({ success: true, user })
    } catch (error) {
        res.status(500).json({ success: false, error: error.message })
    }
}
export const getuserbyid = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        res.status(200).json({ success: true, user })
    } catch (error) {
        res.status(500).json({ success: false, error: error.message })
    }
}
export const updateuser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        res.status(200).json({ success: true, user })
    } catch (error) {
        res.status(500).json({ success: false, error: error.message })
    }
}
export const deleteuser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        res.status(200).json({ success: true, user })
    } catch (error) {
        res.status(500).json({ success: false, error: error.message })
    }
}
