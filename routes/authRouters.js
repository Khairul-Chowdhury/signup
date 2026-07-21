const router = require('express').Router()
const { body } = require('express-validator')

const User = require('../model/User')

const {
    signupGetController,
    signupPostController,
    loginGetController,
    loginPostController,
    logoutController
} = require('../controllers/authController')

const signupValidator = [
    body('username')
        .isLength({ min: 2, max: 15 }).withMessage('Username Must Be 2 to 15 Characters')
        .custom( async username => {
            let user = await User.findOne({ username })
            if (user) {
                return Promise.reject('Username Already Used')
            }
        })
        .trim()
    ,

    body('email')
        .isEmail()
        .custom(async email => {
            let user = await User.findOne({ email })
            if (user) {
                return Promise.reject('email Already Used')
            }
        })
        .normalizeEmail()
    ,

    body("password")
        .isLength({ min: 5 }).withMessage("Password Must be Greater Than 5 characters")
    ,

    body('cpassword')
        .custom((cpassword, { req }) => {
            if (cpassword !== req.body.password) {
             throw new Error('Password Not Matched')
            }  
        })
]

router.get('/signup', signupGetController)
router.post('/signup', signupValidator, signupPostController)

router.get('/login', loginGetController)
router.post('/login', loginPostController)

router.get('/logout', logoutController)


module.exports = router