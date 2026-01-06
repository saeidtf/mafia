import { ActionHandlerResult, ActionHandlerContext } from '../types';
import { handleKill } from './kill';
import { handleProtect } from './protect';
import { handleBlock } from './block';
import { handleSilence } from './silence';
import { handleBlackmail } from './blackmail';
import { handleVest } from './vest';
import { handleInvestigate } from './investigate';
import { handleAlert } from './alert';
import {
  handleRecruit,
  handleDouse,
  handleWatch,
  handleTrack,
  handleTransport,
  handleBite,
  handleClean,
  handleForge,
  handleFrame,
  handleDisguise,
  handleHypnotize,
  handleInfect,
} from './logOnly';

export type ActionHandler = (context: ActionHandlerContext) => ActionHandlerResult;

const actionHandlers: Record<string, ActionHandler> = {
  kill: handleKill,
  protect: handleProtect,
  block: handleBlock,
  silence: handleSilence,
  blackmail: handleBlackmail,
  vest: handleVest,
  investigate: handleInvestigate,
  alert: handleAlert,
  recruit: handleRecruit,
  douse: handleDouse,
  watch: handleWatch,
  track: handleTrack,
  transport: handleTransport,
  bite: handleBite,
  clean: handleClean,
  forge: handleForge,
  frame: handleFrame,
  disguise: handleDisguise,
  hypnotize: handleHypnotize,
  infect: handleInfect,
};

export function getActionHandler(actionType: string): ActionHandler | null {
  return actionHandlers[actionType] || null;
}

export {
  handleKill,
  handleProtect,
  handleBlock,
  handleSilence,
  handleBlackmail,
  handleVest,
  handleInvestigate,
  handleAlert,
  handleRecruit,
  handleDouse,
  handleWatch,
  handleTrack,
  handleTransport,
  handleBite,
  handleClean,
  handleForge,
  handleFrame,
  handleDisguise,
  handleHypnotize,
  handleInfect,
};

