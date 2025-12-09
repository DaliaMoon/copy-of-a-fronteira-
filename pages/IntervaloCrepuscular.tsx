import React from 'react';
import ZonePage from '../components/ZonePage';
import { CHARACTERS } from '../constants';
import { ZoneType } from '../types';
import { Moon } from 'lucide-react';

const IntervaloCrepuscular: React.FC = () => {
  const guide = CHARACTERS.find(c => c.id === 'noctivagus')!;

  return (
    <ZonePage
      zone={ZoneType.MYSTERY}
      title="Intervalo Crepuscular"
      subtitle="Onde o caos fermenta e as memórias rompidas descansam. Não há mal aqui, apenas o desconhecido aguardando luz."
      guide={guide}
      themeColor="text-mystery-violet"
      borderColor="border-violet-500"
      bgColor="bg-violet-900"
      icon={<Moon size={32} className="text-mystery-violet" />}
    />
  );
};

export default IntervaloCrepuscular;