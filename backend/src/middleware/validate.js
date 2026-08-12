const { HttpError } = require('./errorHandler');

// Wraps a zod schema into an Express middleware that validates req.body,
// replacing it with the parsed (and type-coerced) result.
function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const message = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
      return next(new HttpError(400, message));
    }
    req.body = result.data;
    next();
  };
}

function validateQuery(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      const message = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
      return next(new HttpError(400, message));
    }
    req.query = result.data;
    next();
  };
}

module.exports = { validateBody, validateQuery };
