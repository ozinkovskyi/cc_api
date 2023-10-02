const { check } = require('express-validator')
const {
  EMAIL_INVALID_FORMAT,
  EMAIL_REQUIRED,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_UPPERCASE,
  PASSWORD_SPECIAL_CHAR,
  PASSWORD_REQUIRED,
} = require('../constants/validationMessages')

exports.validateEmail = [
  check('email')
    .isEmail()
    .withMessage(EMAIL_INVALID_FORMAT)
    .notEmpty()
    .withMessage(EMAIL_REQUIRED),
]

exports.validatePassword = [
  check('password')
    .isLength({ min: 8 })
    .withMessage(PASSWORD_MIN_LENGTH)
    .isLength({ max: 32 })
    .withMessage(PASSWORD_MAX_LENGTH)
    .matches(/[A-Z]/)
    .withMessage(PASSWORD_UPPERCASE)
    .matches(/[^a-zA-Z0-9]/)
    .withMessage(PASSWORD_SPECIAL_CHAR)
    .notEmpty()
    .withMessage(PASSWORD_REQUIRED),
]
