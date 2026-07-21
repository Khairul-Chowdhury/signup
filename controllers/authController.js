const User = require('../model/User');
const bcrypt = require('bcrypt')

exports.signupGetController = (req, res, next) => {
    res.render('pages/auth/signup', { title: 'Create a new account' })
}

exports.signupPostController = async (req, res, next) => {
    let { username, email, password } = req.body
     
    try {
        let hashedPass = await bcrypt.hash(password, 11);

        let user = new User({
            username,
            email,
            password: hashedPass
            // password
        })

        let createdUser = await user.save();
        console.log('Create successfully' + createdUser)
        res.render('pages/auth/signup', { title: 'Create a new account' })
    }
    catch (e) {
        console.log(e)
        next(e)
    }
}

exports.loginGetController = (req, res, next) => {
    res.render('pages/auth/login', {title: "Login To Your Account"})
}

exports.loginPostController = async (req, res, next) => {
    let { email, password } = req.body
    
    try {
        let user = await User.findOne({ email })

        if (!user) {
            return res.json({
                message: "Invalid Credential"
            })
        }

        let match = await bcrypt.compare(password, user.password)
        if (!match) {
            return res.json({
                message: "Invalid Credential"
            })
        } 

        console.log('Successfully logged in' + user)
        res.render('pages/auth/login', {title: "Login To Your Account"})
    }
    catch (e) {
        console.log(e)
    }
}

exports.logoutController = (req, res, next) => {

}