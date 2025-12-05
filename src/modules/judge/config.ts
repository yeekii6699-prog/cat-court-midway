import { ModuleConfig } from '@cool-midway/core';

/**
 * 判决（用户端）模块配置
 */
export default (): ModuleConfig => {
  return {
    name: '判决模块',
    description: '猫猫法官判决/分析接口',
    order: 1,
  };
};
