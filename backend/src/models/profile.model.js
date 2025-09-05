// src/models/profile.model.js
const pool = require("../db");

async function getByUserId(userId) {
  const [rows] = await pool.query("SELECT * FROM user_profile WHERE user_id = ?", [userId]);
  return rows.length ? rows[0] : null;
}

async function upsert(userId, data) {
  // data expected to already be parsed/normalized
  const existing = await getByUserId(userId);
  if (existing) {
    await pool.query(
      `UPDATE user_profile SET
          personal_phone = ?, personal_dob = ?, personal_age = ?,
          address_line = ?, city = ?, state = ?,
          dependents_count = ?, dependents_ages = ?,
          employment_type = ?, employer = ?,
          annual_gross_income = ?, monthly_expenses = ?,
          investable_assets = ?, outstanding_debt = ?,
          tax_bracket = ?, filing_status = ?, risk_score = ?,
          connectors = ?, preferences = ?, notes = ?, collected_at = ?
       WHERE user_id = ?`,
      [
        data.personalPhone, data.personalDob, data.personalAge,
        data.addressLine, data.city, data.state,
        data.dependentsCount, data.dependentsAges,
        data.employmentType, data.employer,
        data.annualGrossIncome, data.monthlyExpenses,
        data.investableAssets, data.outstandingDebt,
        data.taxBracket, data.filingStatus, data.riskScore,
        data.connectors, data.preferences, data.notes, data.collectedAt,
        userId
      ]
    );
  } else {
    await pool.query(
      `INSERT INTO user_profile (
          user_id, personal_phone, personal_dob, personal_age,
          address_line, city, state,
          dependents_count, dependents_ages,
          employment_type, employer,
          annual_gross_income, monthly_expenses, investable_assets, outstanding_debt,
          tax_bracket, filing_status, risk_score, connectors, preferences, notes, collected_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        data.personalPhone, data.personalDob, data.personalAge,
        data.addressLine, data.city, data.state,
        data.dependentsCount, data.dependentsAges,
        data.employmentType, data.employer,
        data.annualGrossIncome, data.monthlyExpenses, data.investableAssets, data.outstandingDebt,
        data.taxBracket, data.filingStatus, data.riskScore,
        data.connectors, data.preferences, data.notes, data.collectedAt
      ]
    );
  }
}

module.exports = { getByUserId, upsert };
