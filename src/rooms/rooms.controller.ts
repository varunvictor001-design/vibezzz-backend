import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { IsBoolean, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { RoomsService } from './rooms.service';
import { LiveKitService } from '../livekit/livekit.service';

class CreateCallTokenDto {
  @IsString() @MinLength(1) @MaxLength(40)
  displayName!: string;
}

class CreateRoomDto {
  @IsString() @MinLength(2) @MaxLength(48)
  name!: string;

  @IsOptional() @IsBoolean()
  isPrivate = true;
}

@Controller('rooms')
export class RoomsController {
  constructor(private readonly rooms: RoomsService, private readonly liveKit: LiveKitService) {}

  @Post()
  create(@Body() body: CreateRoomDto) {
    return this.rooms.create(body.name, body.isPrivate ?? true);
  }

  @Post(':id/token')
  async createCallToken(@Param('id') id: string, @Body() body: CreateCallTokenDto) {
    const room = this.rooms.findOne(id);
    return this.liveKit.createJoinToken(room.id, body.displayName);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rooms.findOne(id);
  }
}
