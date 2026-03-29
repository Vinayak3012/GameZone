const ExpressError = require("../utils/expressError");
const {
  queryPaginationSchema,
  bodyDailyScoreSchema,
} = require("../utils/joiSchema");

// VALIDATION AND TRANSFORMATION 
const validatePaginationInput = (req, res, next) => {
  const { error, value } = queryPaginationSchema.validate(req.query);
  if (error) {
    return next(new ExpressError(400, error.details[0].message));
  }
  req.paginationData = value;
  next();
};

const validateDailyScoreInput = (req, res, next) => {
  const { error, value } = bodyDailyScoreSchema.validate(req.body);
  if (error) {
    return next(new ExpressError(400, error.details[0].message));
  }
  req.DailyScoreData = value;
  next();
};

module.exports = { validatePaginationInput, validateDailyScoreInput };
