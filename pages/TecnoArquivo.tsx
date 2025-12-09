import React from 'react';
import ZonePage from '../components/ZonePage';
import { CHARACTERS } from '../constants';
import { ZoneType } from '../types';
import { Cpu } from 'lucide-react';

const TecnoArquivo: React.FC = () => {
  const guide = CHARACTERS.find(c => c.id === 'caelum')!;

  return (
    <ZonePage
      zone={ZoneType.TECH}
      title="TecnoArquivo"
      subtitle="Energia estruturada. Lógica, códigos e padrões. Aqui processamos a realidade através da lente da precisão."
      guide={guide}
      themeColor="text-tech-cyan"
      borderColor="border-cyan-500"
      bgColor="bg-cyan-900"
      icon={<Cpu size={32} className="text-tech-cyan" />}
    />
  );
};

export default TecnoArquivo;