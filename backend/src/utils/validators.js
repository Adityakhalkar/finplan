// src/utils/validators.js
const Joi = require("joi");

const signupSchema = Joi.object({
  fullName: Joi.string().min(2).max(200).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const profileSchema = Joi.object({
  personal: Joi.object({
    fullName: Joi.string().required(),
    email: Joi.string().email().required(),
    phone: Joi.string().allow(null,""),
    dob: Joi.date().allow(null),
    age: Joi.number().integer().allow(null)
  }).required(),
  residence: Joi.object({
    addressLine: Joi.string().allow(null,""),
    city: Joi.string().allow(null,""),
    state: Joi.string().allow(null,"")
  }).required(),
  family: Joi.object({
    dependentsCount: Joi.number().integer().min(0).required(),
    dependentsAges: Joi.array().items(Joi.string()).required()
  }).required(),
  employment: Joi.object().allow(null),
  financials: Joi.object().allow(null),
  risk: Joi.object().allow(null),
  insurance: Joi.array().items(Joi.object()).optional(),
  preferences: Joi.object().optional(),
  notes: Joi.string().allow(null,"").optional(),
  collectedAt: Joi.date().allow(null)
});

module.exports = { signupSchema, loginSchema, profileSchema };
