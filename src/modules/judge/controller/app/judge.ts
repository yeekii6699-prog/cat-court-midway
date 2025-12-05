import { Body, Post, Inject } from '@midwayjs/core';
import {
  CoolController,
  BaseController,
  CoolUrlTag,
  CoolTag,
  TagTypes,
} from '@cool-midway/core';
import { JudgeService } from '../../service/judge';

// 作用域默认为 app，依赖 prefix 区分
@CoolUrlTag()
@CoolController({ prefix: '/app/judge' })
export class AppJudgeController extends BaseController {
  @Inject()
  judgeService: JudgeService;

  @CoolTag(TagTypes.IGNORE_TOKEN)
  @Post('/', { summary: '猫猫法官判决' })
  async judge(@Body() body) {
    return this.ok(await this.judgeService.judge(body || {}));
  }
}
