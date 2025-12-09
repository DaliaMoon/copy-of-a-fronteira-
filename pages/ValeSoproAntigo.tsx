import React from 'react';
import ZonePage from '../components/ZonePage';
import { CHARACTERS } from '../constants';
import { ZoneType } from '../types';
import { Feather } from 'lucide-react';

const ValeSoproAntigo: React.FC = () => {
  const guide = CHARACTERS.find(c => c.id === 'lethe')!;

  return (
    <ZonePage
      zone={ZoneType.MAGIC}
      title="Vale do Sopro Antigo"
      subtitle="Energia bruta. Intuição, natureza e símbolos. Onde o vento sussurra verdades que o código não alcança."
      guide={guide}
      themeColor="text-magic-green"
      borderColor="border-emerald-500"
      bgColor="bg-emerald-900"
      icon={<Feather size={32} className="text-magic-green" />}
    />
  );
};

export default ValeSoproAntigo;