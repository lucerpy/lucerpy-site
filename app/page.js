import Abertura from '@/components/Home/Abertura';
import Quem from '@/components/Home/Quem';
import Projetos from '@/components/Home/Projetos';
import Servicos from '@/components/Home/Servicos';
import Transicao from '@/components/Home/Transicao';

// Home v3: rolagem normal, blocos que crescem com o conteúdo. A versão em 3D está na tag proposta-2-3d.
// 1 abertura, 2 frase e quem faz (Farol) · 3 projetos, 4 serviços (Andaime) · 5 transição (Faísca) · 6 rodapé (layout)
export default function Home() {
  return (
    <>
      <Abertura />
      <Quem />
      <Projetos />
      <Servicos />
      <Transicao />
    </>
  );
}
