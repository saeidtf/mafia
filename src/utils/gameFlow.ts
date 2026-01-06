import { Player } from '../types/player';
import { Role } from '../types/role';
import { NightAction } from '../types/game';
import { getActiveRolesForNight } from './roleEngine';
import { checkWinConditions } from './winConditions';

export function processNightPhase(
  players: Player[],
  actions: NightAction[]
): {
  updatedPlayers: Player[];
  results: Array<{ action: NightAction; result: string }>;
} {
  const updatedPlayers = [...players];
  const results: Array<{ action: NightAction; result: string }> = [];

  // Process actions in priority order
  const sortedActions = [...actions].sort((a, b) => {
    const playerA = players.find((p) => p.id === a.playerId);
    const playerB = players.find((p) => p.id === b.playerId);
    const priorityA = playerA?.role?.priority || 999;
    const priorityB = playerB?.role?.priority || 999;
    return priorityA - priorityB;
  });

  for (const action of sortedActions) {
    if (!action.resolved) continue;
    
    // برخی actions نیاز به target ندارند (مثل alert, vest)
    const actor = updatedPlayers.find((p) => p.id === action.playerId);
    if (!actor || !actor.role) continue;
    const ability = actor.role.abilities.night;
    if (!ability) continue;
    
    // اگر action نیاز به target دارد اما targetId ندارد، skip
    if (ability.targetRequired && !action.targetId) continue;

    const target = action.targetId
      ? updatedPlayers.find((p) => p.id === action.targetId)
      : null;

    switch (ability.type) {
      case 'kill':
        // Check if target is protected
        if (!target) {
          results.push({
            action,
            result: `${actor.name} عمل کشتن را انجام داد اما هدفی انتخاب نشد`,
          });
          break;
        }
        if (target.status !== 'protected') {
          const targetIndex = updatedPlayers.findIndex((p) => p.id === target.id);
          if (targetIndex >= 0) {
            updatedPlayers[targetIndex] = {
              ...updatedPlayers[targetIndex],
              status: 'dead',
            };
            results.push({
              action,
              result: `${target.name} توسط ${actor.name} کشته شد`,
            });
          }
        } else {
          results.push({
            action,
            result: `${target.name} از حمله ${actor.name} محافظت شد`,
          });
        }
        break;

      case 'protect':
        if (!target) {
          results.push({
            action,
            result: `${actor.name} عمل محافظت را انجام داد اما هدفی انتخاب نشد`,
          });
          break;
        }
        const targetIndex = updatedPlayers.findIndex((p) => p.id === target.id);
        if (targetIndex >= 0) {
          updatedPlayers[targetIndex] = {
            ...updatedPlayers[targetIndex],
            status: 'protected',
          };
          results.push({
            action,
            result: `${target.name} توسط ${actor.name} محافظت شد`,
          });
        }
        break;

      case 'block':
        if (!target) {
          results.push({
            action,
            result: `${actor.name} عمل مسدود کردن را انجام داد اما هدفی انتخاب نشد`,
          });
          break;
        }
        const blockedIndex = updatedPlayers.findIndex((p) => p.id === target.id);
        if (blockedIndex >= 0) {
          updatedPlayers[blockedIndex] = {
            ...updatedPlayers[blockedIndex],
            status: 'blocked',
          };
          results.push({
            action,
            result: `${target.name} توسط ${actor.name} مسدود شد`,
          });
        }
        break;

      case 'silence':
        if (!target) {
          results.push({
            action,
            result: `${actor.name} عمل ساکت کردن را انجام داد اما هدفی انتخاب نشد`,
          });
          break;
        }
        const silencedIndex = updatedPlayers.findIndex((p) => p.id === target.id);
        if (silencedIndex >= 0) {
          updatedPlayers[silencedIndex] = {
            ...updatedPlayers[silencedIndex],
            status: 'silenced',
          };
          results.push({
            action,
            result: `${target.name} توسط ${actor.name} ساکت شد`,
          });
        }
        break;

      case 'recruit':
        // دعوت به فرقه - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${target.name} توسط ${actor.name} به فرقه دعوت شد`,
        });
        break;

      case 'douse':
        // آغشته کردن به بنزین - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${target.name} توسط ${actor.name} آغشته به بنزین شد`,
        });
        break;

      case 'watch':
        // زیر نظر گرفتن - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${actor.name} ${target.name} را زیر نظر گرفت`,
        });
        break;

      case 'track':
        // ردیابی - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${actor.name} ${target.name} را ردیابی کرد`,
        });
        break;

      case 'transport':
        // جابجایی - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${actor.name} جابجایی انجام داد`,
        });
        break;

      case 'alert':
        // هشدار - در این نسخه فقط لاگ می‌شود
        results.push({
          action,
          result: `${actor.name} هشدار داد`,
        });
        break;

      case 'bite':
        // گاز گرفتن - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${target.name} توسط ${actor.name} گاز گرفته شد`,
        });
        break;

      case 'clean':
        // تمیز کردن - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${target.name} توسط ${actor.name} تمیز شد`,
        });
        break;

      case 'forge':
        // جعل - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${actor.name} وصیت ${target.name} را جعل کرد`,
        });
        break;

      case 'frame':
        // تهمت - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${target.name} توسط ${actor.name} متهم شد`,
        });
        break;

      case 'disguise':
        // مبدل شدن - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${actor.name} به شکل ${target.name} درآمد`,
        });
        break;

      case 'blackmail':
        // اخاذی - مشابه silence
        if (!target) break;
        const blackmailedIndex = updatedPlayers.findIndex((p) => p.id === target.id);
        if (blackmailedIndex >= 0) {
          updatedPlayers[blackmailedIndex] = {
            ...updatedPlayers[blackmailedIndex],
            status: 'silenced',
          };
          results.push({
            action,
            result: `${target.name} توسط ${actor.name} اخاذی شد`,
          });
        }
        break;

      case 'hypnotize':
        // هیپنوتیزم - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${target.name} توسط ${actor.name} هیپنوتیزم شد`,
        });
        break;

      case 'vest':
        // استفاده از جلیقه - محافظت موقت
        const vestedIndex = updatedPlayers.findIndex((p) => p.id === actor.id);
        if (vestedIndex >= 0) {
          updatedPlayers[vestedIndex] = {
            ...updatedPlayers[vestedIndex],
            status: 'protected',
          };
          results.push({
            action,
            result: `${actor.name} از جلیقه استفاده کرد`,
          });
        }
        break;

      case 'infect':
        // آلوده کردن - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        results.push({
          action,
          result: `${target.name} توسط ${actor.name} آلوده شد`,
        });
        break;

      case 'investigate':
        // بررسی - در این نسخه فقط لاگ می‌شود
        if (!target) break;
        const alignment = target.role?.category === 'Mafia' ? 'مافیا' : 'شهروند';
        results.push({
          action,
          result: `${actor.name} ${target.name} را بررسی کرد: ${alignment}`,
        });
        break;

      default:
        // برای ability types دیگر که هنوز پیاده‌سازی نشده‌اند
        if (target) {
          results.push({
            action,
            result: `${actor.name} عمل ${ability.type} را روی ${target.name} انجام داد`,
          });
        } else {
          results.push({
            action,
            result: `${actor.name} عمل ${ability.type} را انجام داد`,
          });
        }
        break;
    }
  }

  // Reset temporary statuses (protected, blocked, silenced) to alive if they were alive, or keep dead
  updatedPlayers.forEach((player, index) => {
    if (player.status === 'protected' || player.status === 'blocked' || player.status === 'silenced') {
      // Find original player to check if they were dead
      const originalPlayer = players.find((p) => p.id === player.id);
      const wasDead = originalPlayer?.status === 'dead';
      updatedPlayers[index] = {
        ...player,
        status: wasDead ? 'dead' : 'alive',
      };
    }
  });

  return { updatedPlayers, results };
}

export function processDayPhase(
  players: Player[],
  votes: Array<{ voterId: string; targetId: string }>
): { executedPlayer: Player | null; voteCounts: Map<string, number> } {
  const voteCounts = new Map<string, number>();

  // Count votes
  votes.forEach((vote) => {
    const current = voteCounts.get(vote.targetId) || 0;
    voteCounts.set(vote.targetId, current + 1);
  });

  // Find player with most votes
  let maxVotes = 0;
  let executedPlayerId: string | null = null;

  voteCounts.forEach((count, playerId) => {
    if (count > maxVotes) {
      maxVotes = count;
      executedPlayerId = playerId;
    }
  });

  if (executedPlayerId && maxVotes > 0) {
    const executedPlayer = players.find((p) => p.id === executedPlayerId);
    return {
      executedPlayer: executedPlayer || null,
      voteCounts,
    };
  }

  return { executedPlayer: null, voteCounts };
}

export function shouldEndGame(players: Player[]): boolean {
  const winCondition = checkWinConditions(players);
  return winCondition !== 'None';
}

export function getNextPhase(currentPhase: 'Night' | 'Day'): 'Night' | 'Day' {
  return currentPhase === 'Night' ? 'Day' : 'Night';
}

