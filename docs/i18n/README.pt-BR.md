<div align="center">

  <img src="../../build/appicon.png" width="84" alt="Quillite Markdown">
  <h1>Quillite Markdown</h1>
  <p><strong>Leia, marque e edite arquivos Markdown locais na mesma janela.</strong></p>
  <p><a href="../../README.md">简体中文</a> · <a href="../../README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <strong>Português (Brasil)</strong> · <a href="README.it.md">Italiano</a> · <a href="README.ru.md">Русский</a></p>
  <p><a href="https://qm.ssssa.cn/#download">Baixar</a> · <a href="../../CHANGELOG.md">Histórico de alterações</a> · <a href="../../screenshots/README.md#português-brasil">Capturas de tela</a> · <a href="https://github.com/liuhang798/quillite-markdown/issues">Relatar um problema</a></p>
  <p><a href="https://github.com/liuhang798/quillite-markdown/releases/tag/v3.5.0"><img src="https://img.shields.io/badge/Quillite-v3.5.0-159A63" alt="v3.5.0"></a> <a href="../../LICENSE"><img src="https://img.shields.io/github/license/liuhang798/quillite-markdown" alt="MIT"></a> <a href="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml"><img src="https://github.com/liuhang798/quillite-markdown/actions/workflows/release.yml/badge.svg" alt="GitHub Actions"></a></p>
</div>

O Quillite é um leitor e editor para desktop desenvolvido com Go e Wails. Abra a pasta de um projeto, busque notas pelo nome do arquivo ou pelo conteúdo e pressione `Ctrl / ⌘ + E` para editar o que está lendo. Não é preciso criar uma conta nem enviar documentos para a nuvem.

## Novidades · v3.5.0

Escolha entre 11 idiomas para a interface. Retome a leitura de onde parou, adicione notas privadas aos destaques e exporte-as separadamente. Fixe o sumário durante a edição e vá direto aos resultados da busca. A rolagem de tabelas longas ficou mais fluida, e você pode excluir linhas ou colunas com o botão direito.

## Download

**[Windows x64 · .exe](https://qm.ssssa.cn/#download)**  ·  **[macOS Intel / Apple Silicon · .dmg](https://qm.ssssa.cn/#download)**  ·  **[Linux x64 · .deb / .AppImage](https://qm.ssssa.cn/#download)**

As versões para Windows e macOS não têm assinatura digital. O sistema pode exibir um aviso na primeira execução. Baixe o instalador pelo site oficial.

## Primeiros passos

1. Abra um arquivo `.md` ou `.txt` e procure um título no sumário à direita para ir até a seção desejada. Selecione um trecho para fazer uma marcação privada sem alterar o original.
2. Edite parágrafos e tabelas diretamente na visualização ao vivo ou mude para o código-fonte com prévia lado a lado para conferir a sintaxe Markdown. Salve com `Ctrl / ⌘ + S`.
3. No modo de leitura, escolha Mais → Ler lado a lado… para abrir um segundo documento. Cada painel tem rolagem independente. O painel da direita é somente leitura e não entra na exportação.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/pt-BR/dark/04-live-editor.png">
  <img src="../../screenshots/readme/pt-BR/04-live-editor.png" alt="Edição ao vivo de parágrafos e tabela (exemplo da v3.5.0)">
</picture>

## Principais recursos

- **Documentos e imagens** — Abra e salve documentos TextPack e TextBundle diretamente ou exporte o Markdown com a pasta de imagens `assets`. Ao criar um pacote, o aplicativo não baixa imagens da internet automaticamente.
- **Gráficos e fórmulas** — Escolha entre 41 tipos de gráficos e diagramas e 95 modelos de fórmulas. Há suporte para Mermaid, ECharts, LaTeX e notação química.
- **Exportação** — Salve como DOCX, HTML, PDF ou uma imagem PNG/JPEG do documento inteiro. Para EPUB, ODT e outros formatos adicionais, instale o Pandoc no computador.

## Privacidade e conexão

A leitura, a edição e a renderização de fórmulas são locais. A tradução por IA envia o conteúdo selecionado ao serviço configurado e o traduz para chinês simplificado. O envio de imagens, o acesso a recursos online e a busca por atualizações exigem conexão. A contagem diária anônima de usuários ativos é independente do envio opcional de relatórios de erros.

## Desenvolvimento e colaboração

[Go](https://go.dev/) · [Wails](https://wails.io/) · CodeMirror 6 · Vite · [MIT](../../LICENSE)

[Compilação e testes](../../docs/testing.md) · [Como contribuir](../../CONTRIBUTING.md) · [Política de segurança](../../SECURITY.md)

Guias de uso · [简体中文](../../README.md#%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C) · [English](../../README.en.md#user-guide)

## Guia de uso

### Leitura, comparação e anexos

Se Markdown atingir o limite de pilha do analisador, o leitor mostrará a fonte completa sem alterar o arquivo. No esboço do editor, um título que atinja esse limite é mostrado como texto; outros títulos mantêm sua formatação. Desenhos SVG simples da área de transferência são colados como PNG. Para manter um vetor original, salve o SVG como um arquivo e insira-o usando anexos locais.

Se todo o esquema atingir o limite do analisador, o esquema ficará temporariamente indisponível, mas você ainda poderá editá-lo. Retornar à janela não permite que uma leitura atrasada do disco substitua edições ou salvamentos mais recentes. Arquivos ausentes e acesso de leitura negado têm avisos separados.

Voltar ao topo move-se para a borda direita quando o contorno é recolhido e abre espaço para ele novamente quando expandido.

A próxima inicialização restaura uma janela normal ou maximizada; a primeira inicialização mantém seu tamanho padrão. Abrir outro documento mantém o layout da janela atual. A troca de documentos durante a preparação de uma exportação a cancela, de modo que o nome e o conteúdo do arquivo não podem vir de documentos diferentes.

**Imagens da tabela:** clique em uma imagem não vinculada no modo de leitura para ampliar, use Tamanho real para inspecionar os detalhes e pressione Esc para retornar. Na edição ao vivo, use os controles de imagem para visualizar ou redimensionar apenas essa imagem. Mantenha a proporção ou desfaça uma alteração de tamanho; a visualização nunca modifica o arquivo.

**Ler ao lado:** abra um documento, escolha Mais → Ler ao lado… no leitor e escolha um segundo arquivo. Você também pode clicar com o botão direito em um arquivo em Recentes, Favoritos ou Explorer e escolher Ler ao lado à direita. A referência é carregada somente após a seleção. Role de forma independente e arraste o divisor (ou foque-o e use as teclas de seta). A referência é somente leitura e excluída de salvamentos, impressões e exportações. Feche com × para restaurar o contorno e layout anteriores.

**Lendo a tradução:** clique com o botão direito em Traduzir seleção para enviar apenas a seleção ao serviço de IA configurado e leia a tradução em chinês simplificado junto com o original. Para seções ou todo o documento, use Traduzir lado a lado e confirme antes de enviar. Pare, retome ou tente novamente apenas as seções com falha. Copie o resultado ou salve um novo `name.zh-CN.md` ao lado do original para manter os anexos relativos funcionando; a fonte nunca é substituída. Um capítulo independente mantém os links de referência, imagens e notas de rodapé que utiliza. As definições de fórmulas e notas de rodapé permanecem em sua forma original e não são enviadas ao serviço de IA. Os anexos não são copiados.

Coloque um `<svg>…</svg>` bruto independente no Markdown para mostrar a arte em leitura, visualização dividida e edição ao vivo. Use `width` e `viewBox` para a largura e proporção pretendidas. Use um bloco de código protegido para mostrar a fonte.

O modo escuro é restaurado antes da primeira pintura. O Linux espera pela preparação da página antes de mostrar a janela; As solicitações de ativação de inicialização do Linux/Windows aguardam a conclusão do show inicial. O macOS mantém o comportamento nativo da janela e segue a aparência do sistema na inicialização.

### Instalação e atualizações

- [qm.ssssa.cn](https://qm.ssssa.cn/) é o site oficial e o único canal de atualização/download do aplicativo. O código-fonte, o histórico de versões e os arquivos de compilação estão no GitHub.
- A instalação do Windows mostra o destino final antes da confirmação. Uma pasta comum personalizada é tratada como pai de um diretório de produto dedicado. As atualizações reutilizam apenas um diretório de instalação validado; a desinstalação preserva os documentos do usuário.
- Os certificados formais do Windows Authenticode/Apple Developer ID não estão configurados. SmartScreen ou Gatekeeper podem exibir avisos. Atualizações ou acesso a arquivos podem exigir autorização dependendo do sistema operacional; uma experiência imediata e gratuita não é garantida.
- Windows e macOS oferecem suporte para download, verificação e atualizações no aplicativo. Os usuários do V3.0.0 podem verificar se há atualizações para o V3.5.0; use o instalador oficial completo quando uma atualização não puder ser aplicada com segurança. Substituir uma versão pela mesma versão não aciona uma notificação de versão mais recente.
- Novos lançamentos aparecem em um banner sem abrir uma caixa de diálogo automaticamente. Ignore o banner para pausar lembretes automáticos por sete dias; verificações manuais ainda estão disponíveis. Abra-o para ver as notas da versão perdida e use Atualizar agora quando compatível ou abra o link de download oficial.

### Edição e salvamento

Ao sair do editor, você volta ao ponto de leitura anterior. Quillite também guarda localmente a posição de até 100 documentos e retoma a leitura se o arquivo não mudou. A posição de leitura é mantida mesmo ao renomear o arquivo no editor.

Nesta versão, no editor, abra o sumário pela seta no canto superior direito e clique no alfinete para fixá-lo à direita. Arraste a divisória para ajustar a largura. O sumário continua aberto ao mudar de seção. Em janelas estreitas, ele se sobrepõe ao texto e volta a ficar fixo quando a janela é ampliada.

Clique em um trecho na barra lateral para ir ao resultado. Filtre os destaques por cor e texto para reencontrar uma passagem. Em janelas estreitas, as ferramentas mais usadas ficam visíveis e as demais são agrupadas no menu de formatação.

Nesta versão,  destaque texto em tabelas, código e links. Também é possível destacar cabeçalhos, texto em várias células, texto em HTML e seções expandidas. A seleção ignora fórmulas, diagramas e conteúdo recolhido, preservando o restante do texto. Revise os destaques por seção, adicione notas privadas, copie trechos selecionados ou exporte todas as notas em um arquivo Markdown separado. A impressão e a exportação normal não incluem anotações. A busca na barra lateral considera edições não salvas no arquivo atual. Clique em “…” para ver mais resultados. Use `Alt + ← / →` para voltar ou avançar durante a leitura.

Antes de renomear, o aplicativo verifica links relativos comuns na pasta aberta sem alterá-los. Em segurança do documento, consulte o espaço de recuperação dos pacotes e salve cópias recuperáveis com os anexos.

1. Escolha Abrir documento para ler um arquivo ou Novo documento para começar a editar. Ctrl / ⌘ + S salva diretamente no local exibido, incluindo documentos novos e salvos automaticamente. Use Salvar como ou Ctrl / ⌘ + Shift + S para escolher um nome ou pasta diferente.
2. Use Edição ao vivo/Fonte no canto inferior direito do cabeçalho do editor. A tabela abaixo descreve as ações do modo explícito.
3. Insira tabelas, imagens, equações ou gráficos na barra de ferramentas; ações adicionais passam para Mais formatação quando o espaço é limitado.
4. Pressione `Ctrl + S` (`⌘ + S` no macOS). O salvamento automático é executado a cada 10 segundos durante a edição, mas pausa a substituição automática quando alterações externas exigem resolução de conflitos.
5. Escolha Exportar documento para opções de saída. A tela inicial e a barra lateral inferior fornecem exemplos de gráficos, equações e formatação.

Links Markdown/texto locais são resolvidos no diretório do arquivo atual e abertos dentro do aplicativo, incluindo Unicode, espaços, diretórios pai e âncoras de seção. Os links da Web ainda usam o navegador padrão; alvos ausentes deixam o documento atual aberto.

| Ação | Área de edição | Prévia lado a lado |
|---|---|---|
| Edição ao vivo | Edite o Markdown formatado | Fecha para liberar toda a largura |
| Código-fonte | Exibe a sintaxe e resume as imagens longas em Base64 com rótulos | Abre no último lado escolhido |
| Restaurar ou fechar a prévia | Mantém o modo de edição | Abre ou fecha separadamente e mantém a escolha ao digitar |
| `Ctrl / ⌘ + E` | Alterna entre edição e leitura em tela cheia | Não alterna entre edição ao vivo e código-fonte |

Se você clicar em um modo enquanto um método de entrada estiver sendo composto, o editor aguardará que o candidato seja confirmado ou cancelado e depois alternará automaticamente.

Clique na linha em branco abaixo de uma tabela renderizada para continuar editando o documento. A digitação mantém a linha em branco necessária para separar a tabela da prosa.

Na edição ao vivo, uma imagem carregada acima da linha ativa não tira o cursor da vista.

A visualização dividida mantém espaço para imagens locais inalteradas durante as edições de texto. Quando a contagem de imagens ou a largura da coluna mudam, ele usa o novo layout em vez de reutilizar o tamanho antigo.

Para Markdown normal, clique em Inserir vídeo ao lado do ícone da imagem (em Mais formatos quando o espaço é limitado). Escolha ou solte um MP4 ou WebM no arquivo local ou cole um URL de vídeo HTTPS direto no link Online e selecione Inserir vídeo. Você também pode colocar um vídeo local diretamente no editor. Caminhos relativos são preferidos; arquivos fora da pasta do documento podem ser referenciados para esta sessão ou copiados explicitamente para `assets`. Os vídeos carregam apenas com um clique na leitura, visualização dividida e edição ao vivo. Cada cartão de editor ao vivo independente pode expor sua fonte sem trocar todo o editor. Edições não relacionadas preservam o estado, a posição e o volume da reprodução. A reprodução depende dos codecs do sistema; use o player do sistema se um clipe local não puder ser reproduzido inline. Insira as páginas da plataforma como links comuns. Referências `<video src>` simples no estilo Typora são reconhecidas e as exportações não coletam vídeos.

A edição ao vivo reutiliza o layout existente sempre que possível. Passar para a próxima célula após editar o texto simples em uma tabela grande atualiza apenas essa célula; a formatação complexa ainda usa uma renderização de tabela completa.

A alternância de modos preserva o conteúdo, a seleção e o histórico de desfazer. O aplicativo lembra o modo e o layout; sair e entrar novamente na edição mantém as escolhas manuais. Clicar novamente em um botão de modo reaplica seu comportamento de visualização automática. Troque a orientação da divisão ou arraste o divisor para ajustar a largura do painel.

## Recursos em detalhes

**Seleção de modelo de IA:** atualize os modelos nas configurações de IA para selecionar modelos compatíveis recém-listados sem esperar por um lançamento. As aposentadorias conhecidas mostram uma data; a troca com um clique requer uma substituição listada para as credenciais atuais. Uma atualização com falha não altera sua seleção e um erro explícito de modelo indisponível não reenvia automaticamente seu texto.

Selecione o texto nos parágrafos ou itens da lista, clique com o botão direito e escolha uma das oito cores. Apenas as palavras selecionadas em cada passagem são destacadas. Clique em um destaque individual para recolori-lo ou removê-lo; os títulos destacados têm um ponto correspondente no contorno da barra lateral. Os destaques são armazenados localmente por caminho do documento, nunca no arquivo Markdown, pacote de documentos, impressão ou exportação. Correspondências incertas após edições são oferecidas para reancoragem manual. Mover ou renomear um arquivo não migra seus destaques.

As exportações renderizadas, como Word, PDF e HTML estilizado, são interrompidas se uma imagem local não puder ser lida. Verifique o caminho, a localização e as permissões de leitura e exporte novamente sem reabrir o documento. “Pacote de documento com imagens” ainda relata explicitamente a falta de recursos sem prometer uso offline completo.

Automático, Inglês (EUA) e Inglês (Reino Unido) estão listados diretamente no submenu Verificação ortográfica. Clique em um item para selecioná-lo; o dicionário atual é verificado, sem menu suspenso.

Mais → A verificação ortográfica agrupa marcas de erros ortográficos, idioma do dicionário e limpeza do dicionário pessoal. Exportar e Imprimir permanecem nas ações de leitura da página (o menu de ações do documento em janelas estreitas), sem entradas duplicadas em Mais. Ctrl / ⌘ + P permanece disponível.

As equações de título retêm subscritos, sobrescritos e frações no esboço de leitura, esboço de edição e `[TOC]` embutido. A pesquisa aceita o texto fonte da fórmula; as âncoras de seção existentes e o conteúdo do documento permanecem inalterados.

V3.1.0 preserva as fórmulas `\(...\)`, `\[...\]`, `$...$` e `$$...$$` coladas de rich text e torna as fórmulas com tubos de tabela com escape consistentes na leitura e na edição ao vivo.

A colagem mista de rich text evita delimitadores matemáticos aninhados e pode usar Markdown alternativo verificado da área de transferência sem reescrever os arquivos existentes.

Tabelas grandes permanecem renderizadas no modo ao vivo. Clique em uma célula para editar in-line; Editar origem da tabela abre o Markdown explicitamente.

Outras ocorrências do texto selecionado utilizam um sublinhado sutil e não fazem parte da seleção.

O rastreamento do esboço de leitura reúne eventos de rolagem por quadro, mede apenas uma seleção limitada de títulos e atualiza apenas seções ativas alteradas. As regressões do navegador cobrem a otimização; o comportamento nativo do Ubuntu ainda precisa de verificação no nível do dispositivo.

### Edição ao vivo e código-fonte

A reconstrução 2026-10-30 do v3.0.2 corrige falsos prompts de reparo de instalação para EXEs portáteis, sobreposição de cabeçalho do abridor de barra lateral e posicionamento de visualização para movimentos de cursor na mesma linha e blocos de código longos. As atualizações portáteis oferecem downloads manuais de EXE portáteis sem exigir instalação. Baixe esta reconstrução da mesma versão novamente; salve documentos e saia completamente do processo antigo antes de instalá-lo ou iniciá-lo, para que o tratamento de instância única não traga de volta a janela antiga.

Essa reconstrução também exclui caixas de diálogo de exportação e cenários de propriedade do aplicativo do substituto de impressão do sistema PDF, preservando o conteúdo do documento e seus componentes HTML legítimos.

A reconstrução 2026-10-29 do v3.0.2 corrige a travessia do bloco do editor quando os widgets renderizados mudam de comprimento, preservando o conteúdo do documento, o histórico de desfazer e as proteções IME.

- A leitura e a edição são retomadas na viewport atual em ambas as direções, usando âncoras do bloco de origem em vez de uma posição de edição antiga. O conteúdo não salvo e o histórico de desfazer são preservados.
- Um esboço de edição recolhível oferece pesquisa de títulos, visualizações em árvore/planas e navegação por capítulos. Começa fechado e se sobrepõe à página sem reduzir a largura do editor.
- O gatilho de contorno tem espaço dedicado no cabeçalho mais à direita, mantendo o histórico de versão e os controles de fechamento de visualização acessíveis em qualquer direção de divisão.
- Títulos, prosa, ênfases, listas, citações, tarefas, códigos e tabelas são renderizados na área de edição. O menu de estilo de texto oferece prosa e H1–H6.
- Clique, selecione e digite dentro das células da tabela e do código sem expandir um bloco inteiro na fonte. O código mantém seu plano de fundo e os controles de bloco aparecem ao passar o mouse ou ao focar no teclado.
- Ver origem/Retornar à visualização renderizada opera em blocos individuais. A sintaxe complexa ou inacabada mantém um substituto de origem editável.
- A seleção de gráfico inteiro usa uma borda de cartão sem barras coloridas na parte superior/esquerda; o destaque do texto fonte e a cópia, exclusão e desfazer do gráfico permanecem disponíveis.
- Desfazer/refazer compartilhado, entrada IME, atalhos de formatação, seleções múltiplas, localizar/substituir e colar rich text de páginas da web ou Word.
- A edição ao vivo não é uma promessa de suporte WYSIWYG completo para todas as extensões Markdown: texto simples, alguma sintaxe complexa e prosa superdimensionada usam fonte alternativa.

### Tabelas, imagens e anexos

- O designer visual da tabela oferece suporte a alterações e ordenação de linhas/colunas, alinhamento de colunas e larguras. As células no local podem ser esvaziadas e editadas novamente.
- Na edição ao vivo, clique com o botão direito em uma célula para inserir uma linha acima ou abaixo, adicionar uma coluna à esquerda ou à direita ou excluir a linha ou coluna atual. Não é possível excluir a linha de cabeçalho nem a única coluna restante. Cada ação pode ser desfeita em uma etapa.
- Em tabelas longas, o cabeçalho permanece visível e a linha e a coluna ativas são realçadas. Clique com o botão direito em uma linha de dados para duplicá-la ou movê-la para cima ou para baixo. Cada ação pode ser desfeita.
- Destaque várias linhas de prosa em uma edição usando HTML portátil `<mark>` ou desative um `==highlight==` legado. As anotações de leitura pessoal permanecem privadas e não alteram o documento.
- A edição ao vivo também exibe um único par `<mark>…</mark>` nas linhas do mesmo parágrafo. O modo de origem mantém as tags e quebras de linha originais.
- O realce deixa fórmulas, código, cabeçalho e identificadores de notas de rodapé intactos. Selecione o rótulo completo para destacar um link de referência de atalho. Para remover apenas parte de um destaque, selecione essas palavras e clique novamente em Destacar; os destaques restantes e a formatação em negrito são preservados.
- O `==highlights==` legado em quebras de linha suaves também pode ser parcialmente apagado. Destacar palavras em negrito ou itálico em uma frase preserva ambos os estilos no leitor. Alterne novamente um rótulo de referência completo para limpar seu realce sem alterar seu alvo.
- A edição ao vivo preserva os intervalos de passagem do layout original ao reutilizar blocos de substituição cujos comprimentos mudam, sem reescrever o texto ou desfazer o histórico ou alternar automaticamente para o modo de origem.
- Cole tabelas de texto TSV ou HTML regulares com células vazias, alinhamento e desfazer preservados. Células mescladas não suportadas ou tabelas de mídia complexas são rejeitadas com feedback em vez de substituir o conteúdo.
- Use anexos locais, URLs online, imagens de referência ou imagens Base64 incorporadas. Ajuste o tamanho, o alinhamento e as linhas de imagem, incluindo imagens dentro de tabelas.
- Cargas longas de imagem Base64 aparecem como rótulos de formato/tamanho mesmo no modo de origem. Apenas a sua exibição é condensada; copiar e salvar preserva os dados completos da imagem.
- As imagens são padronizadas para o diretório `assets` do documento. Armazenamento incorporado, PicGo Cloud, servidor PicGo local e PicGo CLI são opcionais; uploads com falha voltam para o anexo local salvo.
- No v3.0.2, “Salvar rascunho de configuração” mantém os caminhos CLI e as preferências HTTP off-line ao fechar e reiniciar, sem alterar as configurações de upload ativas ou carregar uma imagem de teste. Verifique o upload com sucesso e escolha explicitamente “Salvar e ativar” para aplicar a configuração.
- v3.0.2 reduz a espera ociosa após uploads gerenciados da CLI e mostra as fases mais o tempo decorrido; a velocidade de transferência ainda depende da rede e do host. Uploads bem-sucedidos usam URLs on-line, mantendo backups `assets`. Uploads com falha e imagens inseridas antes da hospedagem ser habilitada mantêm referências locais; as imagens existentes nunca são carregadas automaticamente.
- No v3.0.2, o login do PicGo CLI verifica primeiro a autorização existente e mostra fases separadas de autorização do navegador e de verificação de validade. Fechar, cancelar ou expirar mantém o perfil separado. Use “Reautorizar/trocar conta” para alterar contas. O login por si só não valida uploads nem habilita hospedagem; teste e salve explicitamente.
- CLI “Verificar configurações de upload” usa automaticamente uma imagem de teste integrada; nenhuma seleção de imagem é necessária. O sucesso solicita que você “Salvar e ativar”. Cancelar ou Escar deixa o upload desativado, com um status de não salvo em destaque e salvamento manual disponível enquanto a verificação permanece válida.
- A preparação da CLI mostra bytes/porcentagem reais de download, estágios e tempo decorrido. A instalação de dependência usa um indicador de atividade em vez de uma porcentagem geral simulada. Os caminhos executáveis ​​manuais estão nas configurações avançadas recolhidas.
- PicGo CLI é executado sob demanda sem um servidor em segundo plano. “Prepare CLI automaticamente” baixa versões fixadas de fontes oficiais Node.js/npm após a confirmação, verifica-as e instala de forma privada sem alterar a configuração do sistema Node.js, PATH ou npm. Windows x64, macOS Intel/Apple Silicon e Linux x64 são suportados; internet e várias centenas de MB de espaço livre são necessários. Em seguida, faça login no PicGo Cloud por meio da CLI em seu navegador (um perfil separado preserva as configurações existentes) ou selecione uma CLI `config.json` configurada confiável; em branco reutiliza `~/.picgo/config.json`. Outros hosts ainda podem ser configurados com `picgo set`/`picgo use`. A detecção de versão não pode permitir o upload: carregue explicitamente o PNG de teste integrado, obtenha um URL válido e salve em 10 minutos. A imagem de teste permanece no host até você removê-la. Os caminhos CLI absolutos existentes são suportados, incluindo Windows `picgo.cmd` sem argumentos de comando. Os uploads reais sempre executam `picgo upload`; HTTPS é obrigatório por padrão. No v3.0.2, os hosts HTTP exigem confirmação, reverificação e salvamento de risco explícitos de “Permitir URLs de imagem HTTP”. URLs nunca são atualizados silenciosamente. Os uploads bem-sucedidos inserem o URL original, mantendo os backups locais, e as falhas preservam os ativos locais sem novas tentativas. As imagens locais existentes não são carregadas automaticamente. O v3.0.2 lembra os componentes preparados de forma independente, os redescobre após fechar as configurações ou reiniciar e reconhece componentes legados completos sem ativar uploads automaticamente.
- O Portable Markdown incorpora imagens locais suportadas em uma nova cópia sem modificar o original ou excluir anexos. Referências on-line, ausentes ou complexas interrompem a exportação com feedback.

### 41 tipos de gráficos e 95 modelos de fórmulas

Os gráficos suportam um visualizador ampliado no modo de leitura, visualização dividida e editor ao vivo. Clique em Ampliar gráfico, role ou use +/− para ampliar e arraste para deslocar; Ajustar à janela e Tamanho real redefinem a visualização. Os diagramas Mermaid no modo de leitura também abrem com um clique; gráficos de dados retêm suas interações de legenda. Pressione Esc para fechar. A visualização não altera o conteúdo do documento, a configuração do gráfico ou as dimensões de exportação.

Os gráficos de Gantt mantêm sua janela de visualização de programação: os marcadores de hoje fora do intervalo não esticam a tela nem ocultam o conteúdo do gráfico em visualizações ajustadas e em tamanho real.

A composição dos registros de edição ao vivo começa sem atualizar imediatamente a visualização do editor ou redefinir a seleção nativa. A primeira transação de entrada nativa adota esse estado e a renderização é retomada após a confirmação. Atualizações não essenciais de foco, ortografia, equação, imagem e diagrama aguardam até que a composição termine. As configurações do editor aninhado são reproduzidas em ordem e o descarte cancela retornos de chamada obsoletos. Blocos de código, entrada de bloco cruzado, arrastar e alternar modo também protegem a primeira chave fonética. A interrupção relatada da janela candidata do macOS foi confirmada e corrigida pelo usuário em seu dispositivo; outras combinações de SO/IME ainda exigem testes de regressão contínuos.

As equações ativas não desaparecem mais em 300.000 caracteres do documento ou param após 256 equações. Documentos grandes são digitalizados localmente em um trabalho em segundo plano e equações visíveis são compostas em pequenos lotes. Escolher Live restaura as equações renderizadas; Mais → Exibição de equação → A fonte da equação e a ação da fonte de cada equação permanecem disponíveis. O substituto de origem para outros blocos complexos e os limites de segurança da sintaxe da equação permanecem inalterados.

- 22 tipos Mermaid + 19 gráficos de dados ECharts: fluxogramas, diagramas de sequência, gráficos de Gantt, mapas mentais, gráficos de barras/linhas, gráficos de pizza, histogramas, mapas de calor de calendário e muito mais.
- Tipos comuns fornecem edição de tela ou tabela de dados; a sintaxe complexa mantém a edição e visualização do código-fonte. Os fluxogramas incluem paralelogramos de entrada/saída.
- Os gráficos são renderizados diretamente no editor. Editar gráfico/Ver fonte atualiza o mecanismo original e a cerca Markdown.
- 95 modelos de equações cobrem matemática, física e química, com estruturas visuais, parâmetros, saída inline/exibição/numerada e renderização local KaTeX/mhchem.
- Os exemplos integrados são organizados por categoria. O seletor e os exemplos atuais definem os modelos suportados; nem todas as configurações avançadas de gráfico podem ser convertidas em um formato visual.

### Leitura e gerenciamento de documentos

Escolha entre oito cores de destaque de leitura: amarelo, verde, violeta, cobalto, laranja, cereja, ciano e grafite. Os destaques e os pontos de cabeçalho usam cores correspondentes sem alterar o arquivo Markdown.

A barra lateral lembra automaticamente seu último estado expandido ou recolhido e o restaura antes da primeira pintura, sem configurações extras ou animação de recolhimento. A visualização dividida segue o cursor em uma altura relativa semelhante; a rolagem da visualização manual faz uma pausa até a próxima interação do editor.

- Contornos de documentos pesquisáveis ​​e recolhíveis, pesquisa de documentos, zoom, oito cores de destaque, temas claros/escuros e interfaces em chinês/inglês.
- As configurações de corpo e matemática controlam de forma independente o estilo do corpo, o tamanho da equação e quatro predefinições de espaçamento entre linhas do corpo. Visualize antes de salvar ou cancele para restaurar; o código embutido usa um fundo neutro com reconhecimento de tema na leitura e edição ao vivo.
- O mesmo painel oferece recuo de primeira linha (nenhum ou dois caracteres) e espaçamento entre parágrafos (compacto, padrão ou solto). Estas preferências locais nunca inserem espaços ou linhas em branco no arquivo.
- Para salvar o alinhamento no arquivo, coloque o cursor em prosa ou selecione vários parágrafos. Abra Alinhamento de parágrafo após Gráficos na barra de ferramentas para alinhar à esquerda, ao centro, à direita ou limpar o alinhamento. Quando a barra de ferramentas é muito estreita, as mesmas ações aparecem em Mais formatos. Desfaça em uma única etapa. Títulos, listas, citações, tabelas e blocos de código são ignorados. Outros leitores Markdown podem ignorar o marcador de alinhamento; a prosa, a ênfase e os links permanecem regulares no Markdown.
  As equações de exibição são ignoradas. Se o editor não puder verificar os limites da fórmula, ele deixará o documento inalterado e explicará o porquê.
- Os controles do editor para alinhamento, cor, larguras de coluna, matemática e diagramas incluem breves notas sobre outros visualizadores. Antes de compartilhar, use Mais → Ferramentas de documento → Verificar → Verificar documento para ver quais extensões suportadas seu documento usa e com que frequência. As notas de compatibilidade não são erros e não alteram o documento.
- O Windows Show in Folder seleciona o caminho completo do arquivo sem adivinhar o destino a partir dos títulos das janelas com o mesmo nome.
- As listas de documentos mostram o nome sem extensão na primeira linha e um crachá de tipo mais localização na segunda, distinguindo TextPack, TextBundle e Markdown comum. Caminhos longos truncam sem esconder o distintivo; passe o mouse para ver nomes e caminhos completos. Os arquivos reais nunca são renomeados.
- Recentes, Favoritos e um explorador de pastas. Recente suporta fixação, ordenação e remoção de seleção múltipla `Ctrl / ⌘`. `Shift + click` seleciona uma faixa inclusiva; `Ctrl / ⌘ + Shift + click` adiciona um intervalo à seleção. A remoção de registros não exclui arquivos.
- Recente mantém 100 arquivos não fixados, além de seus pins. O campo abaixo das abas pesquisa nomes de arquivos e textos salvos na lista ativa; a troca de guias aplica a mesma consulta à nova lista. As pesquisas permanecem locais e não abrem documentos nem carregam anexos de pacotes.
- A biblioteca e o contorno do documento compartilham uma barra de rolagem fina que desaparece quando o ponteiro sai e fica mais clara ao passar o mouse ou na navegação pelo teclado, sem mudar o texto da lista.
- A pesquisa não diferencia maiúsculas de minúsculas: nome exato do arquivo (extensão opcional), prefixo do nome do arquivo, outras correspondências de nome de arquivo e, em seguida, correspondências somente de conteúdo. As gravatas mantêm a ordem da lista. Limpar a consulta restaura a lista original e os grupos de pinos.
- Remover do recente apenas limpa um registro. Para mover um documento local para a Lixeira do sistema, clique com o botão direito nele, escolha Excluir arquivo local… e confirme seu caminho completo. Anexos separados não são tocados. A exclusão em massa e as pastas TextBundle não são suportadas.
- Listas longas renderizam apenas linhas próximas à janela de visualização. As correspondências de conteúdo aparecem em lotes e podem ser abertas antes da conclusão da verificação.
- A remoção em massa usa uma caixa de diálogo de confirmação no aplicativo compatível com macOS na barra de ferramentas, menu de contexto ou tecla Delete. Cancelar preserva a seleção; as falhas permanecem passíveis de repetição sem afetar os Favoritos ou o documento não salvo.
- Renomear, salvar como, versões do histórico e recuperação de falhas. O conteúdo restaurado entra primeiro no editor e é gravado no disco somente após ser salvo.
- Compare as alterações do disco com as edições atuais, salve uma cópia separada ou mescle manualmente em vez de substituir silenciosamente as alterações de outro aplicativo.
- Realce adiado e otimizações de visualização para documentos grandes. As visualizações divididas ocultas interrompem a renderização automática e mostram conteúdo novo quando restauradas.
- Documentos grandes não entram mais no modo seguro somente leitura devido à contagem de caracteres ou às imagens Base64 incorporadas: leitura, edição, pesquisa, impressão e exportação permanecem disponíveis. A prosa sem marcadores evita análise redundante; o layout da prosa fora da tela e o destaque do código são adiados, com carregamento lento da imagem. A impressão/exportação carrega explicitamente imagens completas. Documentos grandes e complexos ainda podem levar algum tempo; a abertura nunca trunca ou reescreve a fonte.
- A abertura do documento mostra um indicador leve na área de leitura após 300 ms, com uma dica de espera adicional após 3 segundos. Informa abertura, processamento e exibição de etapas sem percentuais fabricados. A página existente e a lista de arquivos permanecem visíveis; renderizar rendimentos entre estágios e alternar/fechar documentos invalida atualizações desatualizadas da interface do usuário.

### Exportação e ferramentas opcionais

- TextPack/TextBundle usam o fluxo de trabalho normal de abertura, edição e salvamento, sem modos separados de importação/edição direta. Abra `.textpack` através de Open; arraste um TextBundle, selecione seu diretório `.textbundle` por meio da pasta Abrir ou insira o pacote no seletor de arquivos e selecione seu documento de texto. Ctrl/Command+S e salvamento automático de 10 segundos atualizam o pacote original atual.
- Enquanto o pacote original está sendo salvo, o editor mostra “Salvando pacote…”. Você pode continuar digitando; se a gravação terminar com edições mais recentes ainda no editor, o status informará que elas ainda precisam ser salvas.
- Se você digitar durante a preparação e o salvamento manual parar antes de escrever, você será solicitado a salvar novamente. O status também fica visível no modo de leitura e informa quando um documento anterior ainda está sendo salvo.
- As visualizações do pacote carregam primeiro as imagens próximas e reutilizam as leituras. Os candidatos locais `srcset` mantêm um substituto `src` válido em telas de alto DPI; imprimir/exportar materializa imagens fora da tela. TextPack salva e trava dados de pacotes de fluxo de recuperação e preserva anexos, metadados e verificações de conflitos.
- O Document Check procura imagens dentro do pacote, incluindo anexos adicionados durante a edição atual. No leitor ou na visualização dividida, conceda acesso ao lado de uma imagem online bloqueada para atualizá-la também no editor instantâneo. Selecione vários arquivos locais ou cole múltiplas imagens fornecidas pela área de transferência (até 32 por ação); eles são inseridos em ordem com uma única etapa de desfazer.
- O instalador do Windows registra o ícone TextPack, clique duas vezes no comando e no candidato Abrir com; substituir apenas o executável do editor não atualiza esses registros do sistema, portanto, execute o novo instalador. Os usuários da versão portátil podem escolher explicitamente Mais → Definir como aplicativo MD padrão para registrar candidatos e abrir as Configurações do Windows. O registro nunca é executado automaticamente na inicialização ou substitui à força um aplicativo padrão escolhido.
- Salvar como oferece Markdown, TextBundle e TextPack, além de texto simples para um documento TXT atual. O padrão é o formato e a extensão atuais antes de abrir a caixa de diálogo de localização do sistema. Os backups Markdown comuns no mesmo formato não forçam a coleta de imagens; As cópias TXT preservam o texto exato sem analisar a sintaxe da imagem. Cópias Markdown entre pastas ainda rebaseiam referências de imagem suportadas. A edição continua na nova cópia somente após sucesso; o cancelamento deixa o documento atual inalterado. As cópias pacote a pacote retêm todos os recursos e metadados de terceiros sem substituir um destino existente. Markdown (com imagens) no painel de exportação cria uma cópia `.md + assets` comum sem alterar o documento atual; Pacote de documento (com imagens) ainda cria um novo `.textpack`. Nenhuma das exportações altera a origem.
- As revisões do pacote cobrem texto, imagens e metadados. As alterações externas pausam o salvamento automático e exigem comparação, uma mesclagem explícita ou uma cópia completa. Entradas ZIP inalteradas e bytes `info.json` originais são retidos; os salvamentos do diretório substituem com segurança apenas o texto e criam novas imagens sem excluir os recursos existentes.
- O instantâneo de recuperação identifica o pacote original e sua revisão inicial. A cópia de base completa e os novos anexos ficam em `bundle-sessions`, na pasta de configuração, sem limpeza automática. Se o original desaparecer, você poderá recuperar o rascunho e salvar uma cópia completa. O aplicativo não recria nem sobrescreve o original sem avisar. Há um limite de 64 espaços de trabalho e 2 GiB no total, verificado também antes da inserção de imagens. Cada pacote admite até 256 MiB, o texto até 64 MiB e cada imagem até 25 MiB. Se a gravação do texto falhar após a inclusão de anexos em um pacote do tipo pasta, o aplicativo avisa que o salvamento foi parcial e preserva os dados de recuperação.
- Os recursos online ainda exigem adesão e nunca são baixados automaticamente. Os títulos de contorno são analisados ​​em contêineres inertes, evitando que as imagens dos títulos ignorem o consentimento ao entrar no editor. As leituras de imagens locais permanecem dentro do espaço de trabalho controlado. A conversão preserva uma única BOM UTF-8 sem duplicá-la em salvamentos posteriores. Markdown portátil, Markdown com imagens e destinos de exportação/cópia de pacote não podem estar dentro do pacote original atual ou espaços de trabalho gerenciados, e links simbólicos/junções do diretório de destino não são seguidos; selecione o diretório real diretamente. A renomeação direta de pacotes e as exportações baseadas em Pandoc ainda não são suportadas: feche o documento antes de renomear no gerenciador de arquivos ou exporte Markdown portátil antes de usar Pandoc. As exportações renderizadas comuns permanecem disponíveis.
- O histórico de versões restaura o texto Markdown, mantendo os anexos e metadados do pacote atual; não é uma reversão histórica de pacote completo. As linhas de base de recuperação de falhas e os novos ativos são preservados separadamente no espaço de trabalho durável.
- As imagens online são bloqueadas por padrão. Escolha Carregar imagens uma vez ou Sempre permitir este documento, ou altere o padrão e limpe os documentos lembrados em Configurações. Esta permissão não permite estilos de rede ou gráficos. A embalagem normal nunca baixa imagens externas.
- A conversão de empacotamento e formato nunca baixa imagens remotas. Recursos ausentes, fora do pacote e não verificados são relatados; disponibilidade off-line completa não é prometida. Imagens online requerem carregamento explícito após a abertura de um pacote. São suportadas imagens Markdown comuns, de referência, HTML `img src` e notas de rodapé; imagens responsivas complexas, como `srcset`, ainda não são suportadas. As conversões criam apenas novos alvos e rejeitam caminhos, links e arquivos inseguros. Para manter uma imagem, clique com o botão direito em um leitor de pacote ou visualização dividida e confirme a substituição que pode ser revertida. Para conversão em massa, escolha Exportar → Empacotar documento (com imagens) → Salvar cópia TextPack offline…. Somente imagens raster HTTPS públicas são buscadas; links com falha são retidos e relatados, imagens responsivas complexas não são suportadas e o documento original permanece inalterado.
- O salvamento offline decodifica imagens antes de substituir links. Imagens danificadas e imagens acima dos limites de decodificação permanecem vinculadas. O salvamento automático do mesmo texto não interrompe uma exportação em massa; alterações no pacote fonte por outro programa ainda o interrompem. Escape retorna ao painel de exportação após a confirmação ou solicita o cancelamento durante um download em massa.
- Até que os recursos de rede sejam permitidos na sessão pacote-documento, os gráficos mostram a origem e os estilos potencialmente portadores de rede são desativados; os estilos comuns de layout de imagem permanecem. Ativar restaura a renderização. A impressão e as exportações renderizadas solicitam permissão primeiro. Esta política somente de sessão nunca reescreve o documento de origem.
- Um ponto de entrada de exportação fornece Word, HTML com/sem estilo, PDF, PNG/JPEG de alta resolução e Markdown portátil.
- PDF prefere Edge/Chrome/Chromium instalado, com impressão do sistema como alternativa. Pandoc local opcional adiciona EPUB, RTF, ODT, LaTeX e outros formatos.
- Verificação ortográfica off-line em inglês e um dicionário pessoal, além de verificações de documentos, pesquisa de pastas e substituição de lote com confirmação de visualização.
- A edição e revisão opcionais de IA usam seu provedor configurado e a chave de API. Selecione o escopo e confirme o envio; revise e desfaça o resultado. As chaves usam armazenamento de credenciais do sistema, não documentos ou preferências comuns.

## Suporte a Markdown

| Categoria | Sintaxe suportada |
|---|---|
| Texto | Negrito, itálico, tachado, destaque, cor do texto, sublinhado, sobrescrito, subscrito, código embutido |
| Estrutura | H1–H6, Listas, tarefas, cotações, regras horizontais, blocos de código, tabelas, HTML e blocos recolhíveis |
| Links e recursos | Links, links de referência, imagens, notas de rodapé, índice independente `[TOC]` |
| Equações e diagramas | LaTeX, mhchem (Fórmulas químicas), `\tag{…}` (Numeração de equações), Mermaid, ECharts |

A visualização baseia-se no CommonMark/GFM com extensões como destaques e notas de rodapé. DOMPurify limpa HTML; scripts e URLs inseguros não são retidos como conteúdo executável. Outros leitores podem diferir no suporte a cores, layouts de imagens, equações e gráficos.

Quillite suporta extensões simples em negrito chinês, como `**另一行（列）**的`, sem reescrever a fonte. Outros leitores podem exibir esta sintaxe literalmente.

## Privacidade e uso da rede

- A leitura normal, a edição e a renderização de equações são executadas localmente. Imagens online, verificações de atualização e recursos de nuvem habilitados explicitamente exigem uma conexão de rede.
- A opção de melhoria do produto controla apenas relatórios de erros. Quando ativados, os relatórios incluem erros de limpeza de caminho, tipo de sistema, versão e região resolvida pelo servidor. Desativá-lo interrompe o relatório de erros.
- Os relatórios anônimos de atividades diárias são executados de forma independente, no máximo uma vez por instalação por dia, com um identificador de instalação, versão, tipo de sistema e arquitetura. O servidor armazena um hash de identificador irreversível e uma região resolvida, não o IP de origem. Excluem-se documentos, nomes, caminhos, dados de contato e ações específicas.
- O feedback envia apenas conteúdo inserido pelo usuário, capturas de tela carregadas explicitamente, detalhes de contato opcionais e versões de aplicativos/sistemas. O servidor registra seu IP e região de solicitação para administradores; o documento atual não é anexado automaticamente.
- As solicitações de IA confirmadas vão para o provedor selecionado; os uploads de hospedagem de imagens seguem o modo de armazenamento escolhido. Verifique as políticas de privacidade e cobrança de cada provedor antes de usar.

## Capturas de tela

Capturas de tela de documentos de amostra na versão 3.5.0. As imagens se adaptam ao tema claro ou escuro do seu navegador.

Edição ao vivo: digite diretamente parágrafos, listas e tabelas formatados.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/pt-BR/dark/04-live-editor.png">
  <img src="../../screenshots/readme/pt-BR/04-live-editor.png" alt="v3.5.0 · Leitura e edição">
</picture>

| Tela inicial | Visualização de leitura |
|---|---|
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/pt-BR/dark/01-home.png"><img src="../../screenshots/readme/pt-BR/01-home.png" alt="v3.5.0 · Tela inicial"></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/pt-BR/dark/02-reader.png"><img src="../../screenshots/readme/pt-BR/02-reader.png" alt="v3.5.0 · Visualização de leitura"></picture> |

O modo Fonte restaura a visualização dividida. Você pode trocar os dois painéis.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/readme/pt-BR/dark/03-split-editor.png">
  <img src="../../screenshots/readme/pt-BR/03-split-editor.png" alt="v3.5.0 · Código fonte e visualização">
</picture>

A [galeria de capturas de tela](../../screenshots/README.md#português-brasil) mostra os temas claro e escuro nos 11 idiomas. Consulte o guia de início rápido para conhecer os controles.

## Desenvolvimento local

Instale Go 1.25, Node.js 22, Wails 2.13 e as dependências do sistema para Wails. Execute os seguintes comandos na raiz do repositório:

```bash
go install github.com/wailsapp/wails/v2/cmd/wails@v2.13.0
cd frontend
npm ci
cd ..
wails dev
```

O ponto de entrada principal incorpora o frontend e o conecta ao backend do desktop. Construa o frontend antes de executar as verificações do Go. Você também pode criar um instalador do Windows sem publicar uma versão. [main.go](../../main.go) · [Back-end da área de trabalho](../../internal/desktop) · [Instruções de construção e teste](../../docs/testing.md) · [Crie o instalador do Windows localmente](../../RELEASING.md#local-windows-packaging)

## Documentação do projeto

- [Layout do repositório e código-fonte](../../docs/repository-layout.md) — Ponto de entrada de desktop, módulos de backend, frontend, testes e ferramentas de lançamento.

- [Registro de alterações](../../CHANGELOG.md) · [Notas detalhadas para a versão 3.0.0](../../docs/releases/3.0.0-details.md)
- [Guia de contribuição](../../CONTRIBUTING.md) · [Teste](../../docs/testing.md) · [Política de segurança](../../SECURITY.md)
- [Guia para assistentes de codificação de IA](../../AGENTS.md) · [Manual de manutenção (chinês)](../../docs/maintainer-guide.md) · [Guia de lançamento](../../RELEASING.md)
- [Otimizações de memória, impressão de imagens e verificação no ramo de desenvolvimento](../../docs/resource-lifecycle.md)
- [Código fonte do site oficial](https://github.com/liuhang798/quillite-markdown-website)
- [Licença MIT](../../LICENSE)
