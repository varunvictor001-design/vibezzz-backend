import { Injectable, NotFoundException } from '@nestjs/common';
import { randomBytes } from 'node:crypto';

export type Room = {
  id: string;
  name: string;
  isPrivate: boolean;
  createdAt: string;
};

@Injectable()
export class RoomsService {
  // Temporary in-memory store for Sprint 1. Replace with PostgreSQL before multi-instance deployment.
  private readonly rooms = new Map<string, Room>();

  create(name: string, isPrivate: boolean): Room {
    const id = randomBytes(4).toString('hex').toUpperCase();
    const room: Room = { id, name, isPrivate, createdAt: new Date().toISOString() };
    this.rooms.set(id, room);
    return room;
  }

  findOne(id: string): Room {
    const room = this.rooms.get(id.toUpperCase());
    if (!room) throw new NotFoundException('Room not found');
    return room;
  }
}
