import { Module } from '@nestjs/common';
import { LiveKitModule } from '../livekit/livekit.module';
import { RoomsController } from './rooms.controller';
import { RoomsService } from './rooms.service';

@Module({
  imports: [LiveKitModule],
  controllers: [RoomsController],
  providers: [RoomsService],
})
export class RoomsModule {}