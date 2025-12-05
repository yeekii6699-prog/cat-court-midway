import { ModuleConfig } from '@cool-midway/core';

/**
 * Court (two-person room) module
 */
export default (): ModuleConfig => {
  return {
    name: 'Court Room',
    description: 'Two-person sync flow for cat judge',
    order: 2,
  };
};
