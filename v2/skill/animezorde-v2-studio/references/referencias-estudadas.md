# O que veio das referências

Referência é só estudo de técnica. Nada de cena, personagem ou história copiada.

## 1. Canal Ricks Clips (YouTube): a base do ritmo e da retenção
O dossiê completo, com a medição dos 5 vídeos que o usuário mandou, está no Project: `claude/SHORT_AI_BLUEPRINT.md`. Em dúvida de ritmo, corte ou retenção, é ele que vale. O resumo:

- **Gancho:** a ação absurda já acontece no primeiro quadro e fica completa até 2,3 s; sem título.
- **Estrutura:** ação estranha → zombaria → a história vira contra o herói perto dos 22 s → mecanismo com comparação do dia a dia, só depois de 59% do vídeo → quem zombou se dá mal.
- **Movimento:** o enquadramento muda por câmera, não por corte. Um plano a cada 3,8 s, mas algo muda na tela a cada 1,9 s. Medido em 24/12/2026 com `tools/movimento.py`: a câmera anda de 15 a 41% da largura da
  tela por segundo. É daí que vem a câmera que viaja (padrão, 1.3).
- **Passagem:** fusão de 4 a 8 quadros em quase todas as trocas; o corte seco é raro: aparece duas vezes nos cinco vídeos, aos 3,1 s de um e aos 44 s de outro.
- **Luz por atos:** dia → fim de tarde na queda → noite azul no clímax.
- **Legenda:** 1 ou 2 palavras, branca, contorno de ~7 px, centro em 70% da altura, sem animação; nenhum outro texto.
- **Som:** trilha cerca de 20 dB abaixo da voz; volume final em torno de −14 LUFS.
- **Final:** até 0,15 s depois da última palavra, sem despedida.
- **Personagem:** stickman modular 2.5D. **Vem só a construção, nunca os personagens, roupas, falas ou marcas.**

**Onde o v2 é diferente, de propósito:** a base é mais contida (poses de 0,6 a 1,2 s, 1 ou 2 partes em movimento por vez); a troca de lugar é sempre em corte limpo (lá, quase sempre fusão); a
narração vai a uns 150 palavras por minuto (lá, de 201 a 229); a duração é de 70 a 90 s (lá, de 39 a 65 s); e o fim puxa comentário, debate ou parte 2.

## 2. Código aberto que o motor usa
| Origem | O que entrou | Licença |
|---|---|---|
| mrdoob/three.js | renderizador 3D | MIT |
| mromidev/claude-animated-shorts | a caneta `Pen` e as formas de rosto (`toonbase.js`) | MIT |
| davixavier-coder/Animated-23D-Xavier | luzes, tone map, contorno por distância, brilho só no que emite luz, luz dos cartões, gramática de câmera | MIT |
| kelano86/style-short | câmera que voa entre lugares, desfoque de movimento, método de rodadas (medir, comparar, corrigir a maior diferença) | MIT |
| Kenney | modelos 3D | CC0 |

Ideias sem código copiado: medir o próprio vídeo com a mesma régua da referência (kelano86/reverse-video), prévia por plano, batidas automáticas e checagem de cenas repetidas (paullabs/edit-labs-ai).
