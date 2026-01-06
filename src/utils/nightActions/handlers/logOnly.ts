import { ActionHandlerResult, ActionHandlerContext } from '../types';

/**
 * Handler for actions that only log results without changing player status
 */
export function createLogOnlyHandler(actionType: string): (context: ActionHandlerContext) => ActionHandlerResult {
  return (context: ActionHandlerContext): ActionHandlerResult => {
    const { actor, target, players } = context;
    const updatedPlayers = [...players];

    const messages: Record<string, (actor: string, target?: string) => string> = {
      recruit: (a, t) => t ? `${t} توسط ${a} به فرقه دعوت شد` : '',
      douse: (a, t) => t ? `${t} توسط ${a} آغشته به بنزین شد` : '',
      watch: (a, t) => t ? `${a} ${t} را زیر نظر گرفت` : '',
      track: (a, t) => t ? `${a} ${t} را ردیابی کرد` : '',
      transport: (a) => `${a} جابجایی انجام داد`,
      bite: (a, t) => t ? `${t} توسط ${a} گاز گرفته شد` : '',
      clean: (a, t) => t ? `${t} توسط ${a} تمیز شد` : '',
      forge: (a, t) => t ? `${a} وصیت ${t} را جعل کرد` : '',
      frame: (a, t) => t ? `${t} توسط ${a} متهم شد` : '',
      disguise: (a, t) => t ? `${a} به شکل ${t} درآمد` : '',
      hypnotize: (a, t) => t ? `${t} توسط ${a} هیپنوتیزم شد` : '',
      infect: (a, t) => t ? `${t} توسط ${a} آلوده شد` : '',
    };

    const messageFn = messages[actionType];
    if (messageFn) {
      const result = messageFn(actor.name, target?.name);
      if (result) {
        return {
          updatedPlayers,
          result,
        };
      }
    }

    return { updatedPlayers, result: '' };
  };
}

export const handleRecruit = createLogOnlyHandler('recruit');
export const handleDouse = createLogOnlyHandler('douse');
export const handleWatch = createLogOnlyHandler('watch');
export const handleTrack = createLogOnlyHandler('track');
export const handleTransport = createLogOnlyHandler('transport');
export const handleBite = createLogOnlyHandler('bite');
export const handleClean = createLogOnlyHandler('clean');
export const handleForge = createLogOnlyHandler('forge');
export const handleFrame = createLogOnlyHandler('frame');
export const handleDisguise = createLogOnlyHandler('disguise');
export const handleHypnotize = createLogOnlyHandler('hypnotize');
export const handleInfect = createLogOnlyHandler('infect');

