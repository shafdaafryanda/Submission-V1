/* eslint-disable camelcase */
import Joi from 'joi';

export const applicationPayloadSchema = Joi.object({
  user_id: Joi.string().required(),
  job_id: Joi.string().required(),
  status: Joi.string().required(),
});

export const editApplicationPayloadSchema = Joi.object({
  user_id: Joi.string(),
  job_id: Joi.string(),
  status: Joi.string(),
});
