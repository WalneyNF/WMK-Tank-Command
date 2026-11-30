<p align="center"><img src="assets/logo.webp" alt="WMK Tank Command" width="240"></p>

# WMK Tank Command — 4.4 experimental

Simulador de entretenimento e academia brasileira de jogos de tanques 3D. Código original, identidade própria e referências históricas e de outros jogos, sem copiar recursos proprietários.

**Autor:** Walney Moreira Klein — walneyk@hotmail.com

## Executar

Clone o repositório, abra a pasta no VS Code com Live Server ou execute:

```bash
python -m http.server 8000
```

Acesse http://localhost:8000. É necessária conexão para Three.js via CDN e suporte WebGL. Comece com gráficos baixos.

## Controles e recursos

WASD movimenta; mouse controla mira; clique ou Espaço dispara; Shift alterna sniper; scroll zoom; R mira automática; C câmera; G garagem; K libera o mouse; P pausa; F1 ajuda.

- Treinamento com cinco alvos imóveis que não disparam.
- Batalha 7 × 7, dominação, sobrevivência e campanha experimental.
- Identificação de veículos, barras de HP, colisões aproximadas, recarga e efeitos sonoros sintetizados.
- Garagem, catálogo de cinco configurações de veículos, progressão local e edição JSON.
- Oficina: diagnóstico virtual, integridade dos módulos, créditos, inspeção de componentes e modo de laboratório.
- Telemetria exportável e laboratório independente de mira.

## Testes

`node --test tests/*.test.mjs`

## Documentação

- [Academia](manuais/index.html)
- [Manual](manuais/manual.html)
- [Oficina](manuais/oficina.html)
- [Referências](manuais/pesquisa.html)
- [Roadmap](roadmap.html)

## Limitações

Protótipo experimental: modelos adicionais são variantes procedurais do Tiger, sem fidelidade histórica integral. A oficina usa serviços abstratos de gameplay, não procedimentos mecânicos militares. Ainda faltam testes visuais, modelos independentes, inventário de peças, AAP e caça-tanques, multiplayer e árvore tecnológica ramificada.

## Licença

MIT para código original. Three.js mantém licença própria. Projeto independente, sem vínculo com a Wargaming.

## Central de veículos

Abra [catalog.html](catalog.html) para cadastrar, pesquisar, editar, duplicar e excluir registros locais, adicionar imagens, documentar a história e exportar/importar JSON. O botão Treinar abre o jogo com o veículo selecionado. Dados armazenados em localStorage, sujeitos à cota do navegador; exporte backups. Modelos ainda usam a geometria procedural base. Consulte [manual do catálogo](manuais/catalogo.html).

## Map Studio

Abra [map-studio.html](map-studio.html). Editor adaptado do código Frontline Map Studio fornecido pelo autor via GPT Luna. Pinte terrenos, eleve células, coloque objetos e use Testar mapa 3D. O adaptador normaliza a extensão horizontal para até 360 unidades, converte níveis em 2 unidades verticais, desenha materiais por cor e cria representações 3D simplificadas. O treinamento usa spawns azuis/vermelhos e bloqueia água. Consulte [manual](manuais/map-studio.html). Objetivos são marcadores visuais; não há ponte automática nem regras de captura personalizadas ainda.

## Iniciar no Windows com um clique

Extraia todo o ZIP e execute **INICIAR.bat**. O script procura Python 3, inicia um servidor restrito a localhost, escolhe uma porta livre entre 8000 e 8099 e abre o jogo no navegador padrão. Não requer Live Server. Mantenha a janela aberta enquanto joga; Ctrl+C encerra o servidor. É necessária internet para o Three.js via CDN.

## World Studio 1.0.7

Pincéis quadrado/circular/losango (raio zero = célula única), quatro mapas de exemplo, painéis arrastáveis e redimensionáveis com persistência e cadastro de objetos GLB/GLTF em [objects.html](objects.html). Vila de Ferro é um cenário original inspirado na ambientação urbana de Himmelsdorf, sem copiar sua planta. O editor permite escolher objetos cadastrados. Modelos externos exigem CORS; objetos são colisores aproximados e não há física de pontes. [Manual](manuais/world-studio.html).

### Modo sniper
Pressione Shift uma vez para entrar e novamente para sair. O scroll ajusta o zoom (2×, 4×, 8×, 16×) enquanto o modo estiver ativo. WASD e mouse permanecem disponíveis. Soltar Shift não encerra o modo.

## 1.0.8 — Interfaces funcionais

Hangar procedural 3D, carrossel de frota, painel de treinamento com métricas reais, ficha de catálogo com filtros e histórico, cotas ocultas por padrão, textura procedural e neblina reduzida. Os conceitos são direção artística; a geometria e os materiais ainda são simplificados. Não há tripulação simulada nem equivalência fotográfica.

## Centro de comando — laboratório 1.0.9

Abra [command-center.html](command-center.html) pelo menu Comando. Pesquisa, aquisição, estoque, quartel, museu e histórico possuem persistência local experimental e exportação JSON. A frota do laboratório usa o catálogo existente. A economia é separada do motor de batalha nesta etapa; não há bloqueio de treinamento por propriedade. [Estudo das referências](manuais/pesquisa-wot.html).

## Versão 3.0 de testes

Execute INICIAR.bat. Novos módulos: [Configurações](settings.html), [Resultados](results.html), [Academia de estudos](manuais/estudos/index.html) e [Roadmap](roadmap.html). Espaço alterna sniper por padrão; clique esquerdo dispara. A versão é experimental e não reúne todas as funcionalidades planejadas. Economia do Centro de Comando ainda separada. Testes manuais e validação WebGL pendentes.

## 3.0.1 experimental
Botão direito alterna seleção de alvo virtual; indicador dourado persistente até desmarcar ou destruir. Garagem com navegação lateral fixa, ferramentas recolhidas e carrossel inferior. Catálogo com abas e edição separada. Validação visual pendente.

## 3.0.2 experimental
Munições virtuais com estoque por partida e seleção 1–3, nome e histórico por veículo, oficina com histórico de serviços e melhorias procedurais no hangar. Consulte manuais/estudos/vida-do-veiculo.html. Não representa balística real. Validação gráfica pendente.

## 3.0.3 — Tank Heritage
Dossiês históricos, testemunhos, linha do tempo, fontes, acervos externos, galeria com atribuição e diário fictício no catálogo. Consulte manuais/heritage.html. Fotos de acervos são vinculadas, não copiadas. Validação visual pendente.

## Projeto técnico Workshop Studio
[Arquitetura, layout e roadmap 3.1–4.0](manuais/workshop-studio.html). Proposta documentada; implementação pendente.

## Workshop Studio 3.1 experimental
[Oficina 3D educacional](workshop-studio.html): viewport, seleção, gizmos, isolamento, trabalhadores fictícios, ordens temporizadas e álbum. [Manual](manuais/workshop-studio-uso.html). Modelo genérico ilustrativo, economia e condição separadas do motor. Validação WebGL pendente.

### Videoteca do Tank Heritage
Na aba História e vidas, cadastre vídeos do YouTube, canal, idioma, categoria, fonte, anotações e status de estudo. Tiger I inclui Tiger 131: A Twist in the Tale. A reprodução depende da permissão de incorporação do YouTube; o link externo permanece disponível.

## 4.4 experimental
[Centro Tank Soul](soul-center.html), Component Studio integrado ao inspector, passaportes, exposição digital, academia, cadastros IA, biblioteca comunitária, Code Studio JSON e melhorias no Workshop. [Manual e limitações](manuais/soul44.html). Não é uma conclusão integral do roadmap. Validação visual pendente.

## 4.4.1 — WMK Industrial UI
Camada visual compartilhada em industrial.css para catálogo, Tank Soul, centro de comando, objetos, configurações, resultados, museu e Code Studio. Formulários agrupados e identidade grafite/oliva/âmbar. Workshop preservado. Validação visual em navegador pendente.

## 4.4.2 — Catálogo baseado na referência original
Reconstrução do layout da ficha: barra de jogo, CRUD colorido, lista compacta, galeria, história, condição, cartões técnicos e ações inferiores. Dados reais do perfil, sem números decorativos inventados. Geometria e fotos ainda dependem do acervo disponível. Validação visual pendente.

## 6.0 experimental
HUD Studio integrado à apresentação do jogo, listas e HP das equipes, relatório ampliado e Creator Studio com CRUD e backup. [Manual e status por versão](manuais/creator60.html). Preserva oficina e catálogo. Não conclui integralmente o roadmap 4.5–6.0; validação gráfica pendente.

## 7.0 experimental — Digital Instrumentation
[Hybrid HUD Studio](hybrid-studio.html): 42 presets, normal/sniper independentes, retículo e instrumentos retangulares, editor com arraste, undo/redo, importação/exportação JSON, telemetria virtual e perfis ambientais informativos. [Manual técnico](manuais/hybrid70.html). Clima 3D, Monaco integrado, biblioteca online e calibração métrica pendentes. Validação gráfica pendente.

## YEAR 7000 — 8.0 experimental
Nova expansão de ficção científica com quatro máquinas originais, exploração 3D, monólitos de memória, HUD ciano/âmbar, óptica e progresso local. [Abrir expansão](year7000.html) · [Manual](manuais/year7000.html). Heritage 7.0 preservado. Protótipo sem combate e sem validação visual em navegador.
