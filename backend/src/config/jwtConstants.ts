export const jwtConstants = {
  secret: process.env.JWT_SECRET || '',
  expiredIn: process.env.JWT_EXPIRED_IN || '60s',
};
