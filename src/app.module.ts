import { Module } from '@nestjs/common';
import { RoomsModule } from './rooms/rooms.module';
import { HealthController } from './health.controller';
import { LiveKitModule } from './livekit/livekit.module';

@Module({ imports: [RoomsModule, LiveKitModule], controllers: [HealthController] })
export class AppModule {}
