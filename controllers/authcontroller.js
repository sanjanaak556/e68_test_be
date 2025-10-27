require('dotenv').config()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/usermodel')

exports.createuser = async (req, res) => {
    try {
        const { firstname, lastname, email, username, password, usertype, } = req.body
        const hashedpassword = await bcrypt.hash(password, 10)
        const newUser = new User({
            firstname, lastname, email, username, password: hashedpassword, usertype
        })
        await newUser.save()
        res.status(200).json({ message: 'user registered successfully', user: newUser })
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

exports.loginUser = async (req, res) => {
    try {
        const { email, username, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }
        const ismatch = await bcrypt.compare(password, user.password)
        if (!ismatch) {
            return res.status(400).json({ message: 'Invalid password' })
        }
        const token = jwt.sign({
            id: user._id, username: user.username, usertype: user.usertype
        },
            process.env.secretkey)

        const safeUser = {
            id: user._id,
            username: user.username,
            email: user.email,
            usertype: user.usertype
        }

        res.cookie('token', token)
        return res.status(200).json({ message: 'login successful', token, user: safeUser })
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

exports.getprofile = (req, res) => {
    if (!req.user) {
        return res.status(401).json({ message: "not authenticated" })
    }
    const { id, username, email, usertype } = req.user
    return res.status(200).json({
        message: "success",
        user: { id, username, email, usertype }
    })
}

exports.admindashboard = (req, res) => {
    res.json({ message: `Welcome Admin,${req.user.username}` })
}

exports.commondashboard = (req, res) => {
    res.json({ message: `Welcome User,${req.user.username} --- i am a ${req.user.usertype}` })
}
exports.studentdashboard = (req, res) => {
    res.json({ message: `Welcome User,${req.user.username} --- i am a ${req.user.usertype}` })
}
exports.logoutuser = (req, res) => {
    res.clearCookie('token')
    console.log(res.cookie.token)
    res.status(200).json({ message: "logged out successfully" })
}