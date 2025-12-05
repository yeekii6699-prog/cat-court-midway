import { BaseEntity, transformerJson } from '../../base/entity/base';
import { Column, Entity, Index } from 'typeorm';

/**
 * Court room for two-person sync flow
 */
@Entity('court_room')
export class CourtRoomEntity extends BaseEntity {
  @Index({ unique: true })
  @Column({ comment: 'Room join code', length: 64 })
  roomCode: string;

  @Column({ comment: '0: waiting, 1: ready, 2: judged', default: 0 })
  status: number;

  @Index()
  @Column({ name: 'userA_id', comment: 'Room owner', nullable: true })
  userAId: number;

  @Index()
  @Column({ name: 'userB_id', comment: 'Participant', nullable: true })
  userBId: number;

  @Column({
    name: 'userA_data',
    comment: 'Payload from user A',
    type: 'json',
    nullable: true,
    transformer: transformerJson,
  })
  userAData: any;

  @Column({
    name: 'userB_data',
    comment: 'Payload from user B',
    type: 'json',
    nullable: true,
    transformer: transformerJson,
  })
  userBData: any;

  @Column({
    comment: 'Final judgement result',
    type: 'json',
    nullable: true,
    transformer: transformerJson,
  })
  result: any;
}
