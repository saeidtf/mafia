import { useEffect } from 'react';
import { Role } from '../types/role';
import { Button } from './ui/Button';
import { RoleIcon } from './RoleIcon';

interface RoleDescriptionModalProps {
  role: Role;
  onClose: () => void;
}

const abilityTypeLabels: Record<string, string> = {
  kill: 'کشتن',
  protect: 'محافظت',
  investigate: 'بررسی',
  block: 'مسدود کردن',
  silence: 'ساکت کردن',
  recruit: 'دعوت',
  douse: 'آغشته کردن',
  watch: 'زیر نظر گرفتن',
  track: 'ردیابی',
  transport: 'جابجایی',
  alert: 'هشدار',
  bite: 'گاز گرفتن',
  clean: 'تمیز کردن',
  forge: 'جعل',
  frame: 'تهمت',
  disguise: 'مبدل شدن',
  blackmail: 'اخاذی',
  hypnotize: 'هیپنوتیزم',
  reveal: 'معرفی',
  execute: 'اعدام',
  seance: 'صحبت با مرده',
  revive: 'زنده کردن',
  remember: 'به یاد آوردن',
  vest: 'استفاده از جلیقه',
  infect: 'آلوده کردن',
  none: 'هیچکدام',
};

const passiveAbilityLabels: Record<string, string> = {
  detective_immune: 'مصون در برابر کاراگاه',
  first_attack_immune: 'مصون در برابر اولین حمله',
  double_vote: 'رای دو برابر',
  win_on_execution: 'برنده شدن با اعدام',
  haunt_on_death: 'نفرین بعد از مرگ',
  immune_one_attack: 'مصون در برابر یک حمله',
  explode_on_death: 'انفجار هنگام مرگ',
  shoot_on_death: 'شلیک هنگام مرگ',
  full_moon_kill: 'کشتن در شب ماه کامل',
  win_on_target_execution: 'برنده شدن با اعدام هدف',
  become_jester: 'تبدیل به جوکر',
  win_on_survival: 'برنده شدن با زنده ماندن',
  win_on_target_survival: 'برنده شدن با زنده ماندن هدف',
  become_pestilence: 'تبدیل به طاعون',
  see_mafia_chat: 'دیدن چت مافیا',
  know_mafia_members: 'شناسایی اعضای مافیا',
  immune_to_execution: 'مصون در برابر اعدام',
  die_if_not_voted: 'مرگ در صورت عدم رای',
};

export function RoleDescriptionModal({ role, onClose }: RoleDescriptionModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4" onClick={onClose}>
      <div 
        className="bg-gradient-to-br from-mafia-card via-mafia-darker to-mafia-card rounded-lg max-w-md w-full p-6 border-2 border-mafia-primary shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-white">{role.name}</h2>
            <RoleIcon role={role} size="md" />
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <p className="text-mafia-text leading-relaxed">{role.description}</p>
          
          {role.abilities.night && (
            <div className="mt-4 p-3 bg-mafia-darker rounded">
              <p className="text-sm font-semibold text-purple-300 mb-2">قدرت شب:</p>
              <p className="text-sm text-mafia-text">{role.abilities.night.description || abilityTypeLabels[role.abilities.night.type] || role.abilities.night.type}</p>
            </div>
          )}

          {role.abilities.day && (
            <div className="mt-4 p-3 bg-mafia-darker rounded">
              <p className="text-sm font-semibold text-mafia-accent mb-2">قدرت روز:</p>
              <p className="text-sm text-mafia-text">{role.abilities.day.description || abilityTypeLabels[role.abilities.day.type] || role.abilities.day.type}</p>
            </div>
          )}

          {role.abilities.passive && role.abilities.passive.length > 0 && (
            <div className="mt-4 p-3 bg-mafia-darker rounded">
              <p className="text-sm font-semibold text-mafia-primary-light mb-2">قدرت منفعل:</p>
              <ul className="list-disc list-inside text-sm text-mafia-text space-y-1">
                {role.abilities.passive.map((passive, index) => (
                  <li key={index}>{passiveAbilityLabels[passive] || passive}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Close Button */}
        <Button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-mafia-primary-dark to-mafia-primary hover:from-mafia-primary hover:to-mafia-primary-light text-white shadow-md"
        >
          متوجه شدم
        </Button>
      </div>
    </div>
  );
}

