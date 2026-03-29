const Joi = require("joi");

const queryPaginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
});
//score, timeUsed, puzzle_id, isFullyCompleted
const bodyDailyScoreSchema = Joi.object({
  score: Joi.number().integer().min(0).required(),
  timeUsed: Joi.number().integer().min(0).required(),
  puzzle_id: Joi.string().required(),
  isFullyCompleted: Joi.bool().required(),
});

module.exports = { queryPaginationSchema, bodyDailyScoreSchema };
