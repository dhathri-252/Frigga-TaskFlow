import Joi from 'joi';

const validateTaskCreate = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string().trim().min(1).max(100).required().messages({
      'any.required': 'Title is required',
      'string.base': 'Title must be a string',
      'string.empty': 'Title cannot be empty',
      'string.max': 'Title cannot exceed 100 characters',
    }),
    description: Joi.string().trim().max(500).allow('', null).default('').messages({
      'string.base': 'Description must be a string',
      'string.max': 'Description cannot exceed 500 characters',
    }),
    completed: Joi.boolean().default(false),
  });

  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const messages = error.details.map(d => d.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', '),
      errors: messages,
    });
  }
  next();
};

const validateTaskUpdate = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string().trim().min(1).max(100).messages({
      'string.base': 'Title must be a string',
      'string.empty': 'Title cannot be empty',
      'string.max': 'Title cannot exceed 100 characters',
    }),
    description: Joi.string().trim().max(500).allow('', null).messages({
      'string.base': 'Description must be a string',
      'string.max': 'Description cannot exceed 500 characters',
    }),
    completed: Joi.boolean(),
  }).min(1).messages({
    'object.min': 'At least one field must be provided for update',
  });

  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const messages = error.details.map(d => d.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', '),
      errors: messages,
    });
  }
  next();
};

export { validateTaskCreate, validateTaskUpdate };