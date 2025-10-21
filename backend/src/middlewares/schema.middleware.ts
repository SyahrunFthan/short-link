import { NextFunction, Request, Response } from "express";
import { ZodError, ZodSchema } from "zod";

const schemas = (schema: ZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = {
        ...req.body,
        ...req.params,
        ...req.query,
      };

      await schema.parseAsync(data);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages: Record<string, string> = {};

        for (const issue of error.issues) {
          const field = issue.path[0]?.toString();
          const message = res.__(issue.message);
          errorMessages[field] = message;
        }

        return res.status(400).json(errorMessages);
      }

      return res.status(500).json({ message: "Validation error" });
    }
  };
};

export default schemas;
