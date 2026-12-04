# Retrospectiva 2026 · 3M + V 🎬

Vídeo de retrospectiva de uma amizade, feito **100% em código** com [Remotion](https://remotion.dev) (React + TypeScript).
Ele tem 4:22 em Full HD (1920×1080, 30 fps) e foi pensado para passar na TV.

![Prévia](docs/preview-genero.jpg)

O visual mistura Spotify Wrapped, colagens de Polaroid, cinema indie e tipografia animada. Ele é dividido em cinco atos:

1. **Abertura**: flashes de fotos na batida e "stats" do ano.
2. **Caos**: cortes rápidos com legendas engraçadas, vídeos e um meme.
3. **Nostalgia**: Polaroids, luz de filme, grão e tarjas de cinema.
4. **Futuro**: formatura chegando e um resumo do ano em flashes que aceleram.
5. **Final**: a última foto com a piada tipográfica "3M, ~~ops~~, **3M + V**".

![Encerramento](docs/preview-fim.jpg)

## Como funciona

- **Cortes na batida.** Cada cena dura um número de *batidas*, não de segundos. Cada música tem seu BPM (medido por [`scripts/detect_bpm.py`](scripts/detect_bpm.py)) e a grade de cortes acompanha a faixa que está tocando.
- **Três músicas com crossfade.** Cada faixa entra numa cena específica (`MUSIC_TRACKS` em [`src/config.ts`](src/config.ts)).
- **Audio ducking.** A música abaixa sozinha quando entra um vídeo com fala ou risada, e quase some no meme.
- **Layout que se adapta à foto.** Fotos deitadas ocupam a tela inteira. Fotos em pé ficam de um lado, alternando a cada cena, com a legenda do outro lado.
- **Roteiro como dado.** Ordem, legendas, durações e transições ficam todas em [`src/roteiro.ts`](src/roteiro.ts).
- **Animação determinística.** Usa `spring`, `interpolate` e `random(seed)`, então todo render sai idêntico.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o Remotion Studio para assistir e ajustar ao vivo |
| `npm run render` | Gera o vídeo final em `out/retrospectiva-2026.mp4` |
| `npm run render:draft` | Gera um rascunho rápido em meia resolução |
| `npm run manifest` | Lê `public/midia` de novo (dimensões, durações, áudio) |
| `npm run check` | Gera o manifesto e verifica os tipos |

> As fotos, os vídeos e as músicas **não estão no repositório**, por privacidade e por direitos autorais. Veja [`public/midia/LEIA-ME.md`](public/midia/LEIA-ME.md).

## Estrutura

```
src/
  config.ts          formato, músicas (BPM, cena de entrada, trecho)
  roteiro.ts         ordem das cenas + legendas
  timeline.ts        calcula onde cada cena começa (grade de batidas por música)
  Soundtrack.tsx     trilha + crossfade + ducking
  scenes/            tipos de cena (Wrapped, Polaroid, cinema, futuro, meme, final)
  components/        Polaroid, legendas animadas, confete, grão de filme…
  generated/         manifesto de mídia (gerado automaticamente)
scripts/
  gen-manifest.mjs   lê dimensões (com EXIF), durações e se há áudio
  detect_bpm.py      estima o BPM, a primeira batida e o perfil de energia da música
  preview-stills.mjs renderiza um quadro de cada cena para revisão rápida
```
