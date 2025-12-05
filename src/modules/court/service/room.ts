import { BaseService, CoolCommException } from '@cool-midway/core';
import { Init, Inject, Provide } from '@midwayjs/core';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Repository } from 'typeorm';
import { CourtRoomEntity } from '../entity/room';
import { JudgeService } from '../../judge/service/judge';

type SubmitBody = Record<string, any>;

@Provide()
export class CourtRoomService extends BaseService {
  @InjectEntityModel(CourtRoomEntity)
  courtRoomEntity: Repository<CourtRoomEntity>;

  @Inject()
  judgeService: JudgeService;

  @Inject()
  ctx;

  @Init()
  async init() {
    await super.init();
    this.setEntity(this.courtRoomEntity);
  }

  private normalizeRoomCode(roomCode?: string) {
    const code = (roomCode || '').trim();
    if (!code) {
      throw new CoolCommException('roomCode is required');
    }
    return code;
  }

  private resolveRole(room: CourtRoomEntity, userId?: number) {
    if (!userId) return null;
    if (room.userAId && room.userAId === userId) return 'A';
    if (room.userBId && room.userBId === userId) return 'B';
    return null;
  }

  private syncStatus(room: CourtRoomEntity) {
    if (room.status === 2) return room;
    room.status = room.userAId && room.userBId ? 1 : 0;
    return room;
  }

  private buildRoomState(room: CourtRoomEntity, currentUserId?: number) {
    const role = this.resolveRole(room, currentUserId);
    const youSubmitted =
      role === 'A' ? !!room.userAData : role === 'B' ? !!room.userBData : false;
    const partnerSubmitted =
      role === 'A'
        ? !!room.userBData
        : role === 'B'
        ? !!room.userAData
        : !!(room.userAData && room.userBData);
    const partnerJoined =
      role === 'A'
        ? !!room.userBId
        : role === 'B'
        ? !!room.userAId
        : !!(room.userAId && room.userBId);
    const bothSubmitted = !!(room.userAData && room.userBData);
    const resultReady = room.status === 2 && !!room.result;

    const pickStory = (data: any) => {
      if (!data) return null;
      if (typeof data === 'string') return data;
      if (typeof data === 'object') {
        return data.aStory ?? data.story ?? data.content ?? null;
      }
      return null;
    };

    return {
      roomId: room.id,
      roomCode: room.roomCode,
      status: room.status,
      role,
      partnerJoined,
      youSubmitted,
      partnerSubmitted,
      bothSubmitted,
      canJudge: bothSubmitted && room.status !== 2,
      result: resultReady ? room.result : undefined,
      // 便于前端双方同步展示诉求
      aStory: pickStory(room.userAData),
      bStory: pickStory(room.userBData),
      userAData: room.userAData,
      userBData: room.userBData,
    };
  }

  private async getRoom(roomId?: number, roomCode?: string) {
    let room: CourtRoomEntity = null;
    if (!roomId && !roomCode) {
      throw new CoolCommException('roomId or roomCode is required');
    }
    if (roomId) {
      room = await this.courtRoomEntity.findOne({ where: { id: roomId } });
    } else if (roomCode) {
      const code = this.normalizeRoomCode(roomCode);
      room = await this.courtRoomEntity.findOne({ where: { roomCode: code } });
    }
    if (!room) {
      throw new CoolCommException('room not found');
    }
    return room;
  }

  async join(roomCode: string) {
    const currentUserId = this.ctx?.user?.id;
    if (!currentUserId) {
      throw new CoolCommException('login required');
    }
    const code = this.normalizeRoomCode(roomCode);
    let room = await this.courtRoomEntity.findOne({ where: { roomCode: code } });
    if (!room) {
      room = this.courtRoomEntity.create({
        roomCode: code,
        status: 0,
        userAId: currentUserId,
      });
      room = await this.courtRoomEntity.save(room);
      return this.buildRoomState(room, currentUserId);
    }

    this.syncStatus(room);
    const role = this.resolveRole(room, currentUserId);
    if (role) {
      return this.buildRoomState(room, currentUserId);
    }

    if (room.status === 2) {
      throw new CoolCommException('room already finished');
    }
    if (room.userAId && room.userBId) {
      throw new CoolCommException('room is full');
    }

    if (!room.userAId) {
      room.userAId = currentUserId;
    } else {
      room.userBId = currentUserId;
    }
    this.syncStatus(room);
    room = await this.courtRoomEntity.save(room);
    return this.buildRoomState(room, currentUserId);
  }

  async check(roomId?: number, roomCode?: string) {
    const currentUserId = this.ctx?.user?.id;
    const room = await this.getRoom(roomId, roomCode);
    this.syncStatus(room);
    const role = this.resolveRole(room, currentUserId);
    if (!role) {
      throw new CoolCommException('please join room first');
    }
    return this.buildRoomState(room, currentUserId);
  }

  async submit(payload: {
    roomId?: number;
    roomCode?: string;
    data?: SubmitBody;
    submitInfo?: SubmitBody;
  }) {
    const { roomId, roomCode } = payload;
    const data = payload.data ?? payload.submitInfo;
    const currentUserId = this.ctx?.user?.id;
    if (!currentUserId) {
      throw new CoolCommException('login required');
    }
    if (!data || typeof data !== 'object') {
      throw new CoolCommException('submit payload is empty');
    }
    const room = await this.getRoom(roomId, roomCode);

    if (room.status === 2) {
      throw new CoolCommException('room already judged');
    }

    let role = this.resolveRole(room, currentUserId);
    if (!role) {
      if (!room.userAId) {
        role = 'A';
        room.userAId = currentUserId;
      } else if (!room.userBId) {
        role = 'B';
        room.userBId = currentUserId;
      } else {
        throw new CoolCommException('please join room first');
      }
    }

    if (role === 'A') {
      room.userAData = data;
    } else {
      room.userBData = data;
    }

    this.syncStatus(room);
    await this.courtRoomEntity.save(room);
    return this.buildRoomState(room, currentUserId);
  }

  async judge(roomId?: number, roomCode?: string) {
    const currentUserId = this.ctx?.user?.id;
    if (!currentUserId) {
      throw new CoolCommException('login required');
    }
    const room = await this.getRoom(roomId, roomCode);
    const role = this.resolveRole(room, currentUserId);
    if (!role) {
      throw new CoolCommException('only room members can judge');
    }
    if (!room.userAData || !room.userBData) {
      throw new CoolCommException('waiting for both submissions');
    }
    if (room.status === 2 && room.result) {
      return this.buildRoomState(room, currentUserId);
    }

    const result = await this.judgeService.judge({
      roomCode: room.roomCode,
      userA: room.userAData,
      userB: room.userBData,
    });

    room.result = result;
    room.status = 2;
    await this.courtRoomEntity.save(room);
    return this.buildRoomState(room, currentUserId);
  }
}
