import type { Request, Response } from 'express';
import type { User } from '../../drizzle/schema';

export interface TrpcContext {
  user: User | null;
  req: Request;
  res: Response;
}

export const createContext = async (req: Request, res: Response): Promise<TrpcContext> => {
  // Authentication logic would go here
  return {
    user: null, // Default to null, session handling would populate this
    req,
    res,
  };
};
