// Side-effect import — extends Express Request with authenticated user
declare global {
  namespace Express {
    interface Request {
      user?: import('./auth.types').AuthenticatedUser;
    }
  }
}

export {};
