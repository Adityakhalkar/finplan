// src/presenters/profile.presenter.js
const { profileSchema } = require("../utils/validators");
const profileModel = require("../models/profile.model");
const { setProfileCompleted } = require("../models/user.model");

async function upsertProfilePresenter(userId, profileBody) {
  const { error, value } = profileSchema.validate(profileBody);
  if (error) {
    const err = new Error(error.details[0].message);
    err.status = 400;
    throw err;
  }

  // normalize fields for model
  const personal = value.personal || {};
  const residence = value.residence || {};
  const family = value.family || {};
  const financials = value.financials || {};
  const connectors = JSON.stringify(value.connectors || {});
  const preferences = JSON.stringify(value.preferences || {});
  const insurance = JSON.stringify(value.insurance || []);

  const data = {
    personalPhone: personal.phone || null,
    personalDob: personal.dob || null,
    personalAge: personal.age || null,
    addressLine: residence.addressLine || null,
    city: residence.city || null,
    state: residence.state || null,
    dependentsCount: family.dependentsCount || 0,
    dependentsAges: JSON.stringify(family.dependentsAges || []),
    employmentType: value.employment?.employmentType || null,
    employer: value.employment?.employer || null,
    annualGrossIncome: financials.annualGrossIncome || null,
    monthlyExpenses: financials.monthlyExpenses || null,
    investableAssets: financials.investableAssets || null,
    outstandingDebt: financials.outstandingDebt || null,
    taxBracket: value.tax?.taxBracket || null,
    filingStatus: value.tax?.filingStatus || null,
    riskScore: value.risk?.score || null,
    connectors,
    preferences,
    notes: value.notes || null,
    collectedAt: value.collectedAt || null
  };

  await profileModel.upsert(userId, data);
  await setProfileCompleted(userId);
  return { message: "Profile saved" };
}

async function getProfilePresenter(userId) {
  const profile = await profileModel.getByUserId(userId);
  if (!profile) {
    const err = new Error("Profile not found");
    err.status = 404;
    throw err;
  }
  return profile;
}

module.exports = { upsertProfilePresenter, getProfilePresenter };
