import { Injectable, UnauthorizedException } from '@nestjs/common';
import { OAuth2Client } from 'google-auth-library';
import { googleConfig } from 'src/config/googleConfig';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { JwtPayload } from 'src/interfaces/jwt-payload.interface';
import slugify from 'slugify';

@Injectable()
export class AuthService {
  private client = new OAuth2Client(googleConfig.clientId);

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async loginWithGoogle(
    token: string,
  ): Promise<{ access_token: string; user: any }> {
    const ticket = await this.client.verifyIdToken({
      idToken: token,
      audience: googleConfig.clientId,
    });

    const payload = ticket.getPayload();

    const email = payload?.email;
    const sub = payload?.sub;
    const full_name = payload?.name;

    if (!email || !sub) {
      throw new UnauthorizedException('Invalid Google token');
    }
    let user = await this.usersService.findByEmail(email);
    if (!user) {
      const slug = slugify(full_name ?? email, { lower: true, strict: true });
      user = await this.usersService.createUser({
        email,
        full_name: full_name ?? 'Unknown',
        googleId: sub,
        slug,
      });
    }
    // JWT
    const jwtPayload: JwtPayload = { sub: user.id, email: user.email };
    const access_token = await this.jwtService.signAsync(jwtPayload);

    return { access_token, user };
  }
}
