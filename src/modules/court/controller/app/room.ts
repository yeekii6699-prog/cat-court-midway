import { Body, Get, Inject, Post, Query } from '@midwayjs/core';
import { BaseController, CoolController, CoolUrlTag } from '@cool-midway/core';
import { CourtRoomService } from '../../service/room';

@CoolUrlTag()
@CoolController({ prefix: '/app/court/room' })
export class AppCourtRoomController extends BaseController {
  @Inject()
  courtRoomService: CourtRoomService;

  @Post('/join', { summary: 'Create or join a room by code' })
  async join(@Body('roomCode') roomCode: string) {
    return this.ok(await this.courtRoomService.join(roomCode));
  }

  @Get('/check', { summary: 'Polling endpoint to check room status' })
  async check(
    @Query('roomId') roomId: number,
    @Query('roomCode') roomCode: string
  ) {
    const id = roomId ? Number(roomId) : undefined;
    return this.ok(await this.courtRoomService.check(id, roomCode));
  }

  @Post('/submit', { summary: 'Submit current user story' })
  async submit(@Body() body) {
    const roomId = body?.roomId ? Number(body.roomId) : undefined;
    const roomCode = body?.roomCode;
    const data = body?.data ?? body?.submitInfo;
    return this.ok(await this.courtRoomService.submit({ roomId, roomCode, data }));
  }

  @Post('/judge', { summary: 'Trigger judge when both submitted' })
  async judge(@Body('roomId') roomId: number, @Body('roomCode') roomCode: string) {
    const id = roomId ? Number(roomId) : undefined;
    return this.ok(await this.courtRoomService.judge(id, roomCode));
  }
}
