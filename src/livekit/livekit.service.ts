import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { AccessToken } from 'livekit-server-sdk';

@Injectable()
export class LiveKitService {
  async createJoinToken(roomId: string, displayName: string) {
    const serverUrl = process.env.LIVEKIT_URL;
    const apiKey = process.env.LIVEKIT_API_KEY;
    const apiSecret = process.env.LIVEKIT_API_SECRET;

    if (!serverUrl || !apiKey || !apiSecret) {
      throw new ServiceUnavailableException(
        'LiveKit is not configured. Set LIVEKIT_URL, LIVEKIT_API_KEY and LIVEKIT_API_SECRET in the backend .env file.',
      );
    }

    const roomName = `vibezzz_${roomId.toLowerCase()}`;
    const identity = `guest_${randomUUID()}`;
    const safeName = displayName.trim().replace(/[<>\\r\\n]/g, '').slice(0, 40) || 'Guest';

    const accessToken = new AccessToken(apiKey, apiSecret, {
      identity,
      name: safeName,
      ttl: '15m',
    });

    accessToken.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });

    return {
      serverUrl,
      token: await accessToken.toJwt(),
      identity,
      roomName,
    };
  }
}
