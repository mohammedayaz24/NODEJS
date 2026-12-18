const {body, validationResult} = require('express-validator');


async function validateResult(req, res, next){
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({errors : errors.array()})
    }

    next();
}


const registerUserValidationResults = [
    body("username")
        .isString()
        .withMessage("Username must be a String")
        .isLength({ min : 3, max:20 })
        .withMessage("Username must be be between 3 and 20 characters"),
        
    body("email")
        .isEmail()
        .withMessage("Invalid email Address"),

    body("password")
        .isLength({min:6})
        .withMessage("password must be at least 6 characters long"),
    validateResult
]

module.exports = { registerUserValidationResults }