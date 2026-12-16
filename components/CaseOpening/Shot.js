import Image from 'next/image';

// Captura enquadrada: cut = [topo, direita, base] em % do original (tira sobra de outra seção e barra de rolagem).
export default function Shot({ cut: [t, r, b] = [0, 0, 0], width, height, className = '', ...img }) {
  const w = width * (1 - r / 100);
  return (
    <div className={className} style={{ overflow: 'hidden', aspectRatio: `${w} / ${height * (1 - (t + b) / 100)}` }}>
      <Image {...img} width={width} height={height} style={{ display: 'block', width: `${(100 * width) / w}%`, maxWidth: 'none', height: 'auto', marginTop: `${(-height * t) / w}%` }} />
    </div>
  );
}
