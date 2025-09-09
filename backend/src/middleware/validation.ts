import { Request, Response, NextFunction } from 'express';
import { validationResult, ValidationChain } from 'express-validator';
import { CustomError } from './errorHandler';

export const validate = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    // Run all validations
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    const extractedErrors: any[] = [];
    errors.array().map(err => extractedErrors.push({ 
      field: err.type === 'field' ? (err as any).path : 'unknown',
      message: err.msg 
    }));

    throw new CustomError(
      `Validation failed: ${extractedErrors.map(e => `${e.field}: ${e.message}`).join(', ')}`,
      400
    );
  };
};
