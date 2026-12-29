// Portuguese (Brazil) for the dashboard. The page is written in English; this translates what is on screen
// (text, title, aria-label, placeholder) and puts the English back when you switch, without reloading.
// A string that is not listed here stays in English.
(function () {
  "use strict";

  const PT = {
    // shell and shortcuts
    "Skip to content": "Pular para o conteúdo",
    "Sidebar": "Barra lateral",
    "Main": "Principal",
    "Home": "Início",
    "Projects": "Projetos",
    "Live": "Ao vivo",
    "Styles": "Estilos",
    "Settings": "Configurações",
    "Collapse": "Recolher",
    "Collapse the sidebar": "Recolher a barra lateral",
    "Expand the sidebar": "Expandir a barra lateral",
    "Search projects and clips": "Buscar projetos e cortes",
    "Network mode": "Modo de rede",
    "Keyboard shortcuts": "Atalhos do teclado",
    "Keyboard shortcuts (?)": "Atalhos do teclado (?)",
    "Switch theme": "Trocar o tema",
    "Switch to light theme": "Mudar para o tema claro",
    "Switch to dark theme": "Mudar para o tema escuro",
    "Show this list": "Mostrar esta lista",
    "Close a dialog or menu": "Fechar uma janela ou menu",
    "Space": "Espaço",
    "Editor: play or pause": "Editor: tocar ou pausar",
    "Editor: back 5 s / pause / forward 5 s (L while playing = 2x)": "Editor: voltar 5 s / pausar / avançar 5 s (L tocando = 2x)",
    "Editor: split at the playhead": "Editor: dividir na posição atual",
    "Editor: set the start / end at the playhead": "Editor: marcar início / fim na posição atual",
    "Editor: delete the keyframe at the playhead": "Editor: apagar o keyframe na posição atual",
    "Editor: undo / redo": "Editor: desfazer / refazer",

    // common
    "Loading...": "Carregando...",
    "Loading ...": "Carregando ...",
    "Close": "Fechar",
    "Copy": "Copiar",
    "Cancel": "Cancelar",
    "Open": "Abrir",
    "Stop": "Parar",
    "Resume": "Continuar",
    "Delete": "Apagar",
    "Remove": "Remover",
    "Download": "Baixar",
    "Share": "Compartilhar",
    "Edit": "Editar",
    "Watch": "Assistir",
    "Publish": "Publicar",
    "More actions": "Mais ações",
    "Something went wrong": "Algo deu errado",
    "Go to Home": "Ir para o Início",
    "Progress": "Progresso",
    "Copy failed. Select the text and press Ctrl+C.": "Não foi possível copiar. Selecione o texto e aperte Ctrl+C.",
    "Upload failed: the connection was lost.": "Falha no envio: a conexão caiu.",

    // job status
    "Queued": "Na fila",
    "Running": "Em andamento",
    "Stopping": "Parando",
    "Done": "Concluído",
    "Failed": "Falhou",
    "Cancelled": "Cancelado",
    "Interrupted": "Interrompido",
    "Stopped": "Parado",
    "Waiting in the queue": "Esperando na fila",
    "Starting": "Iniciando",
    "Downloading": "Baixando",
    "Analysing audio": "Analisando o áudio",
    "Transcribing": "Transcrevendo",
    "Scoring moments": "Avaliando os momentos",
    "Rendering": "Renderizando",
    "Finishing": "Finalizando",
    "Finished": "Finalizado",
    "Interrupted: click Resume to continue": "Interrompido: clique em Continuar",
    "Recorded stream": "Live gravada",
    "Podcast": "Podcast",
    "Re-render": "Renderizar de novo",
    "CapCut draft": "Projeto do CapCut",
    "Link": "Link",
    "Video file": "Arquivo de vídeo",
    "Cancelled.": "Cancelado.",
    "Stopping the live session ...": "Parando a sessão ao vivo ...",
    "Resumed: back in the queue.": "Retomado: de volta à fila.",
    "Done.": "Concluído.",
    "Full log": "Registro completo",
    "Log": "Registro",
    "View log": "Ver registro",
    "Project actions": "Ações do projeto",

    // home
    "Clips from your streams, made on your PC": "Cortes das suas lives, feitos no seu PC",
    "Turn a stream into ready-to-post clips": "Transforme uma live em cortes prontos para postar",
    "Paste a link or drop a video. StreamClipper finds the best moments, adds captions and makes vertical MP4s.":
      "Cole um link ou solte um vídeo. O StreamClipper acha os melhores momentos, coloca legendas e gera MP4s verticais.",
    "Paste a link or drop a video": "Cole um link ou solte um vídeo",
    "Paste a stream link or drop a video": "Cole o link de uma live ou solte um vídeo",
    "Stream link or video": "Link da live ou vídeo",
    "Choose file": "Escolher arquivo",
    "Get clips": "Gerar cortes",
    "Twitch, YouTube or Kick links, or upload a video.": "Links da Twitch, YouTube ou Kick, ou envie um vídeo.",
    "Twitch, YouTube or Kick links, the full path of a video on this PC, or drop a file.":
      "Links da Twitch, YouTube ou Kick, o caminho completo de um vídeo neste PC, ou solte um arquivo.",
    "On the network only links and uploads work.": "Pela rede só funcionam links e envios.",
    "Video file on this PC.": "Arquivo de vídeo neste PC.",
    "Remove the video": "Remover o vídeo",
    "Auto (streamer split)": "Automático (tela dividida)",
    "Layout preset": "Layout",
    "Auto (from the link)": "Automático (pelo link)",
    "Recorded stream (VOD)": "Live gravada (VOD)",
    "Podcast or interview": "Podcast ou entrevista",
    "Live stream": "Transmissão ao vivo",
    "Screen share with webcam (AI picks)": "Live de tela (a IA escolhe)",
    "Screen share": "Live de tela",
    "The transcript is sent to Claude (your Claude Code account) to choose the moments and titles. Video files only. The other options here are not used, except the number of clips and the language.":
      "A transcrição é enviada ao Claude (sua conta do Claude Code) para escolher os momentos e os títulos. Só funciona com arquivo de vídeo. Das outras opções, só valem a quantidade de cortes e o idioma.",
    "Minimum score": "Nota mínima",
    "None (rule-based titles)": "Nenhuma (títulos por regras)",
    "Ollama (on this PC)": "Ollama (neste PC)",
    "Ollama (not running)": "Ollama (desligado)",
    "Gemini (needs GEMINI_API_KEY)": "Gemini (precisa de GEMINI_API_KEY)",
    "Auto-detect": "Detectar automaticamente",
    "Style default": "Padrão do estilo",
    "Default (0.55s)": "Padrão (0,55s)",
    "Original": "Original",
    "Brand kit": "Sua marca",
    "Editing effects": "Efeitos de edição",
    "Punch-in zoom": "Zoom de destaque",
    "Zooms in on the payoff and hype words; faces stay in view": "Aproxima no auge e nas palavras fortes; os rostos continuam visíveis",
    "Speech enhancement": "Melhorar a voz",
    "Less background noise and some room echo": "Menos ruído de fundo e um pouco menos de eco",
    "Less background noise": "Menos ruído de fundo",
    "Remove filler words (um, uh)": "Remover hesitações (um, uh)",
    "Brand kit: logo, handle, font and cards from Settings. An intro card delays the hook, so keep it short.":
      "Sua marca: logo, @, fonte e telas definidas em Configurações. A tela de abertura atrasa o gancho, então deixe curta.",
    "Brand kit: set it up first in": "Sua marca: configure primeiro em",
    "Off": "Desligado",
    "Light (1.08x)": "Leve (1,08x)",
    "Medium (1.12x)": "Médio (1,12x)",
    "Strong (1.2x)": "Forte (1,2x)",
    "Light (keeps more game sound)": "Leve (mantém mais o som do jogo)",
    "Strong": "Forte",
    "Mode": "Modo",
    "Aspect ratio": "Proporção",
    "Higher = fewer, stronger clips": "Maior = menos cortes, mais fortes",
    "Clips to make": "Quantidade de cortes",
    "Best first; 0 = every clip above the score": "Os melhores primeiro; 0 = todos acima da nota",
    "AI for titles": "IA para os títulos",
    "Set GEMINI_API_KEY before you start the dashboard to use Gemini.": "Defina GEMINI_API_KEY antes de abrir o painel para usar o Gemini.",
    "Stream language": "Idioma da live",
    "Hindi caption script": "Escrita das legendas em hindi",
    "Hindi script": "Escrita do hindi",
    "Pick Hinglish for Roman Latin Hindi captions": "Escolha Hinglish para hindi em letras latinas",
    "Jump-cut pacing": "Ritmo dos cortes de pausa",
    "Translate captions": "Traduzir legendas",
    "English runs locally via Whisper; other languages use AI titles LLM": "Inglês roda no seu PC pelo Whisper; outros idiomas usam a IA dos títulos",
    "Render ready-to-post MP4s": "Gerar MP4s prontos para postar",
    "CapCut drafts": "Projetos do CapCut",
    "Captions": "Legendas",
    "· Hook": "· Gancho",
    "Change styles": "Mudar estilos",
    "Advanced": "Avançado",
    "Files": "Arquivos",
    "Wait for the upload to finish.": "Espere o envio terminar.",
    "Paste a stream link, upload a video or enter a file path.": "Cole um link, envie um vídeo ou digite o caminho do arquivo.",
    "Live clipping started.": "Cortes ao vivo iniciados.",
    "Project added. Clips show up as they are made.": "Projeto adicionado. Os cortes aparecem conforme ficam prontos.",
    "Recent projects": "Projetos recentes",
    "View all": "Ver todos",
    "No projects yet. Paste a link above to start your first one.": "Nenhum projeto ainda. Cole um link acima para começar.",

    // set-up check
    "Check again": "Verificar de novo",
    "Set-up check": "Verificação da instalação",
    "Runs in the background. Green means ready; amber items are optional or have a fix.":
      "Roda em segundo plano. Verde está pronto; amarelo é opcional ou tem solução.",
    "Hide the set-up check": "Esconder a verificação",
    "Got it": "Entendi",
    "Used to cut and render the clips.": "Usado para cortar e renderizar.",
    "Install ffmpeg, add it to PATH, then restart the dashboard.": "Instale o ffmpeg, coloque no PATH e reinicie o painel.",
    "How to install": "Como instalar",
    "ffmpeg is ready": "ffmpeg pronto",
    "ffmpeg is missing": "ffmpeg não encontrado",
    "GPU ready": "Placa de vídeo pronta",
    "Transcription runs on your NVIDIA GPU.": "A transcrição roda na sua placa NVIDIA.",
    "No GPU found (optional)": "Nenhuma placa de vídeo (opcional)",
    "CPU works, just slower.": "Funciona no processador, só que mais devagar.",
    "GPU set-up": "Configurar a placa",
    "CapCut found": "CapCut encontrado",
    "Clips can open in CapCut as drafts.": "Os cortes podem abrir no CapCut como projetos.",
    "CapCut not found (optional)": "CapCut não encontrado (opcional)",
    "Only needed for CapCut drafts. MP4 clips work without it.": "Só é preciso para projetos do CapCut. Os MP4s funcionam sem ele.",
    "Get CapCut": "Baixar o CapCut",

    // projects
    "Filter projects": "Filtrar projetos",
    "Every stream or video you clipped. One project runs at a time; the others wait in the queue.":
      "Todas as lives e vídeos que você cortou. Um projeto roda por vez; os outros esperam na fila.",
    "New project": "Novo projeto",
    "All": "Todos",
    "No projects yet": "Nenhum projeto ainda",
    "Paste a stream link or drop a video on Home to make your first clips.": "Cole um link ou solte um vídeo no Início para fazer os primeiros cortes.",
    "Nothing matches": "Nada encontrado",
    "No project in this group.": "Nenhum projeto neste grupo.",
    "Show all": "Mostrar todos",

    // clips
    "Audit not saved for this clip.": "Este corte não tem auditoria salva.",
    "Check": "Teste",
    "Result": "Resultado",
    "Detail": "Detalhe",
    "Create link": "Criar link",
    "Works for people on the same Wi-Fi/network. The link is shown once.": "Funciona para quem está na mesma rede Wi-Fi. O link aparece uma única vez.",
    "Link expires after": "O link expira em",
    "No preview": "Sem prévia",
    "No MP4 (render was off)": "Sem MP4 (a renderização estava desligada)",
    "No breakdown saved.": "Nenhum detalhamento salvo.",
    "Posted": "Postado",
    "Rejected": "Rejeitado",
    "Share links need network mode: streamclipper dashboard --lan": "Links exigem o modo de rede: streamclipper dashboard --lan",
    "Render the clip first": "Renderize o corte primeiro",
    "Same hook style": "Mesmo estilo de gancho",
    "Re-render with another style": "Renderizar com outro estilo",
    "Makes a new version next to this clip. The original stays.": "Cria uma nova versão ao lado deste corte. A original continua.",
    "Unmark posted": "Desmarcar postado",
    "Mark as posted": "Marcar como postado",
    "Mark removed.": "Marcação removida.",
    "Marked as posted.": "Marcado como postado.",
    "Unmark rejected": "Desmarcar rejeitado",
    "Mark as rejected": "Marcar como rejeitado",
    "Marked as rejected.": "Marcado como rejeitado.",
    "Export audit": "Auditoria do vídeo",
    "Open in CapCut again": "Abrir no CapCut de novo",
    "Open in CapCut": "Abrir no CapCut",
    "Delete this clip?": "Apagar este corte?",
    "Move to trash": "Mover para a lixeira",
    "Posted (click to unmark)": "Postado (clique para desmarcar)",
    "Download MP4": "Baixar MP4",
    "Download MP4 (render the clip first)": "Baixar MP4 (renderize o corte primeiro)",
    "Copy caption": "Copiar legenda",
    "Open in CapCut (this job ran without CapCut drafts)": "Abrir no CapCut (este projeto foi feito sem projetos do CapCut)",
    "More clip actions": "Mais ações do corte",
    "Versions": "Versões",
    "Working on it": "Trabalhando nisso",
    "Clips show up here when the job has found and rendered them.": "Os cortes aparecem aqui quando forem encontrados e renderizados.",
    "No clips": "Nenhum corte",
    "No moment passed the quality bar. Try a lower minimum score in Advanced on Home.":
      "Nenhum momento atingiu a nota. Tente uma nota mínima menor em Avançado, no Início.",
    "Best score": "Melhor nota",
    "Time in stream": "Ordem na live",
    "Sort clips": "Ordenar cortes",
    "All categories": "Todas as categorias",
    "Category": "Categoria",
    "Posted status": "Situação da postagem",
    "Not posted": "Não postados",
    "No clip matches": "Nenhum corte encontrado",
    "Change the filters or the search.": "Mude os filtros ou a busca.",
    "Clear filters": "Limpar filtros",
    "Share all": "Compartilhar tudo",
    "Download all (ZIP)": "Baixar tudo (ZIP)",
    "Import all to CapCut": "Importar tudo para o CapCut",
    "Background tasks": "Tarefas em segundo plano",

    // live
    "Live stream link (Twitch, YouTube Live, Kick)": "Link da live (Twitch, YouTube Live, Kick)",
    "Full path of a video on this PC": "Caminho completo de um vídeo neste PC",
    "Put the path without quotes. Nothing is copied.": "Digite o caminho sem aspas. Nada é copiado.",
    "Upload a video": "Enviar um vídeo",
    "File on this PC": "Arquivo neste PC",
    "Start live clipping": "Começar a cortar ao vivo",
    "Start a live session": "Iniciar uma sessão ao vivo",
    "Paste the channel link while it is live. Clips appear above as soon as they are ready.":
      "Cole o link do canal enquanto ele está ao vivo. Os cortes aparecem acima assim que ficam prontos.",
    "Stop after (minutes)": "Parar depois de (minutos)",
    "0 = when the stream ends": "0 = quando a live acabar",
    "Max clips per hour": "Máximo de cortes por hora",
    "Caption and hook style": "Estilo da legenda e do gancho",
    "Choose a video and wait for the upload to finish.": "Escolha um vídeo e espere o envio terminar.",
    "Live clipping": "Cortes ao vivo",
    "Clip a stream while it is still live. Clips appear here as soon as they are ready.":
      "Corte a live enquanto ela acontece. Os cortes aparecem aqui assim que ficam prontos.",
    "No clip yet. A moment needs to pass the minimum score first.": "Nenhum corte ainda. Um momento precisa atingir a nota mínima.",
    "No live session running": "Nenhuma sessão ao vivo",
    "Paste a live stream link below to start.": "Cole o link de uma live abaixo para começar.",
    "Past sessions": "Sessões anteriores",

    // styles
    "Caption style": "Estilo da legenda",
    "Hook style": "Estilo do gancho",
    "Picked per clip from its category": "Escolhido em cada corte pela categoria",
    "Picked per clip from its category.": "Escolhido em cada corte pela categoria.",
    "auto (per clip)": "automático (por corte)",
    "Set as default": "Usar como padrão",
    "Default for new projects": "Padrão para novos projetos",
    "Default": "Padrão",
    "How captions and the hook headline look on your clips. Click a style to preview it; set it as the default for new projects.":
      "Como ficam as legendas e o título de gancho nos cortes. Clique em um estilo para ver; defina como padrão para novos projetos.",
    "Caption styles": "Estilos de legenda",
    "The spoken words on the clip.": "As palavras faladas no corte.",
    "Hook styles": "Estilos de gancho",
    "The headline banner in the first seconds.": "A faixa de título nos primeiros segundos.",

    // settings and brand kit
    "None": "Nenhum",
    "The caption style's font": "A fonte do estilo da legenda",
    "Upload image or font": "Enviar imagem ou fonte",
    "Save brand kit": "Salvar marca",
    "Remove brand kit": "Remover marca",
    "Remove the brand kit?": "Remover a marca?",
    "The uploaded files stay in the brand folder.": "Os arquivos enviados continuam na pasta da marca.",
    "The saved brand kit does not load:": "A marca salva não carrega:",
    "Logo or watermark": "Logo ou marca d'água",
    "Logo corner": "Canto do logo",
    "Auto picks a corner clear of captions, faces and the app's buttons": "Automático escolhe um canto longe das legendas, rostos e botões do app",
    "Logo width (% of the video)": "Largura do logo (% do vídeo)",
    "Logo opacity (0.2-1)": "Opacidade do logo (0,2-1)",
    "Handle": "Seu @",
    "Shown small in a free corner": "Aparece pequeno em um canto livre",
    "Caption font": "Fonte da legenda",
    "Highlight colour": "Cor de destaque",
    "Nearest caption colour is used": "É usada a cor de legenda mais próxima",
    "Hook box colour": "Cor da caixa do gancho",
    "Intro image": "Imagem de abertura",
    "Intro text": "Texto de abertura",
    "Intro seconds": "Segundos de abertura",
    "Outro image": "Imagem de encerramento",
    "Outro text": "Texto de encerramento",
    "Outro seconds": "Segundos de encerramento",
    "An intro card delays the hook, and the first 2 seconds decide if people keep watching. Leave it empty or keep it at most 1.5 s. Logo and cards are in the MP4 only; CapCut drafts get the handle, font and colours.":
      "A tela de abertura atrasa o gancho, e os 2 primeiros segundos decidem se a pessoa continua assistindo. Deixe vazia ou com no máximo 1,5 s. Logo e telas só entram no MP4; os projetos do CapCut recebem o @, a fonte e as cores.",
    "Network mode: the brand kit can be changed only on this PC.": "Modo de rede: a marca só pode ser alterada neste PC.",
    "Save defaults": "Salvar padrões",
    "Save workspace": "Salvar pasta",
    "Run system check": "Verificar o sistema",
    "Defaults for new projects, folders, CapCut, AI and a system check.": "Padrões de novos projetos, pastas, CapCut, IA e verificação do sistema.",
    "Defaults for new projects": "Padrões para novos projetos",
    "Used by Get clips on Home.": "Usados pelo botão Gerar cortes, no Início.",
    "Browse styles": "Ver estilos",
    "Workspace": "Pasta de trabalho",
    "Jobs, uploads and clips are saved here.": "Projetos, envios e cortes são salvos aqui.",
    "In use": "Em uso",
    "Default workspace folder": "Pasta de trabalho padrão",
    "Restart the dashboard to use a new folder.": "Reinicie o painel para usar uma pasta nova.",
    "Only needed for CapCut drafts.": "Só é preciso para projetos do CapCut.",
    "Draft folder": "Pasta de projetos",
    "Close it before Open in CapCut": "Feche antes de usar Abrir no CapCut",
    "Ready": "Pronto",
    "closed": "fechado",
    "Optional. Rule-based titles work without AI.": "Opcional. Os títulos por regras funcionam sem IA.",
    "Gemini API key": "Chave da API do Gemini",
    "Set": "Definida",
    "Not set": "Não definida",
    "Available": "Disponível",
    "Optional": "Opcional",
    "To use Gemini, set GEMINI_API_KEY before you start the dashboard. The key is never shown here.":
      "Para usar o Gemini, defina GEMINI_API_KEY antes de abrir o painel. A chave nunca aparece aqui.",
    "Logo, handle, font, colours and intro/outro cards. Turn it on per project under Advanced on Home.":
      "Logo, @, fonte, cores e telas de abertura e encerramento. Ative em cada projeto em Avançado, no Início.",
    "Publishing": "Publicação",
    "Post clips with your own YouTube and Instagram accounts. Uploads are private unless you pick unlisted.":
      "Poste com suas contas do YouTube e do Instagram. Os envios ficam privados, a menos que você escolha não listado.",
    "Share links": "Links de compartilhamento",
    "Network mode: links work for people on the same Wi-Fi.": "Modo de rede: os links funcionam para quem está no mesmo Wi-Fi.",
    "This PC only.": "Só neste PC.",
    "System check": "Verificação do sistema",
    "Checks Python, ffmpeg, Whisper, the GPU and CapCut.": "Verifica Python, ffmpeg, Whisper, placa de vídeo e CapCut.",
    "Share links work on your Wi-Fi/network when you start the dashboard with: streamclipper dashboard --lan":
      "Os links funcionam na sua rede quando o painel é aberto com: streamclipper dashboard --lan",
    "No share links yet. Use the Share button of a clip or a project.": "Nenhum link ainda. Use o botão Compartilhar de um corte ou projeto.",
    "What": "O quê",
    "Expires": "Expira",
    "State": "Situação",
    "Revoke": "Revogar",
    "Revoke this link?": "Revogar este link?",
    "People who have it can no longer open it.": "Quem tem o link não vai mais conseguir abrir.",
    "Link revoked.": "Link revogado.",
    "Running the system check ...": "Verificando o sistema ...",
    "Status": "Situação",
    "Fix": "Solução",

    // publishing
    "TikTok pack": "Pacote do TikTok",
    "TikTok publish pack (you post it)": "Pacote para TikTok (você posta)",
    "Private (only you)": "Privado (só você)",
    "Unlisted (anyone with the link)": "Não listado (quem tiver o link)",
    "Privacy": "Privacidade",
    "Publish at (optional)": "Publicar em (opcional)",
    "Your local time. A scheduled video stays private until then.": "No seu horário. O vídeo agendado fica privado até lá.",
    "Title": "Título",
    "At most 100 characters. #Shorts is added to the description.": "No máximo 100 caracteres. #Shorts é adicionado à descrição.",
    "Description": "Descrição",
    "Hashtags": "Hashtags",
    "Caption": "Legenda",
    "At most 2,200 characters and 30 hashtags.": "No máximo 2.200 caracteres e 30 hashtags.",
    "Make pack": "Criar pacote",
    "Connect it in Settings": "Conecte em Configurações",
    "TikTok's posting API needs an app review, so you get a folder with the MP4, caption, hashtags and a best-time note to post from the TikTok app.":
      "A API do TikTok exige aprovação do app, então você recebe uma pasta com o MP4, a legenda, as hashtags e o melhor horário para postar pelo app.",
    "Where": "Onde",
    "Making the publish pack ...": "Criando o pacote ...",
    "YouTube Shorts (YouTube publishes each at its time)": "YouTube Shorts (o YouTube publica cada um no horário)",
    "TikTok publish packs (you post them)": "Pacotes para TikTok (você posta)",
    "Suggested times": "Horários sugeridos",
    "Show plan": "Mostrar plano",
    "Schedule": "Agendar",
    "When": "Quando",
    "Clip": "Corte",
    "Nothing to plan: every rendered clip is already published there (rejected clips are skipped).":
      "Nada a agendar: todos os cortes renderizados já foram publicados lá (os rejeitados ficam de fora).",
    "YouTube is not connected yet.": "O YouTube ainda não está conectado.",
    "Schedule week": "Agendar a semana",
    "Spreads the rendered clips over the next 7 days, best first. YouTube uploads happen now and stay private until their time.":
      "Distribui os cortes pelos próximos 7 dias, os melhores primeiro. O envio ao YouTube é feito agora e fica privado até a hora marcada.",
    "First day": "Primeiro dia",
    "Clips per day": "Cortes por dia",
    "Times (optional)": "Horários (opcional)",
    "Suggested times: weekdays 18:00-21:00, weekends 11:00-13:00 (a common heuristic, not measured on your audience).":
      "Sugestão: dias de semana das 18h às 21h, fins de semana das 11h às 13h (regra geral, não medida com o seu público).",
    "Publishing works only on this PC.": "A publicação só funciona neste PC.",
    "Reconnect YouTube": "Reconectar o YouTube",
    "Connect YouTube": "Conectar o YouTube",
    "Disconnect": "Desconectar",
    "Sign in to Google in the browser window that opened.": "Entre na sua conta Google na janela que abriu.",
    "Disconnect YouTube?": "Desconectar o YouTube?",
    "The saved sign-in is deleted from this PC. Uploaded videos stay on YouTube.": "O acesso salvo é apagado deste PC. Os vídeos enviados continuam no YouTube.",
    "YouTube disconnected.": "YouTube desconectado.",
    "Connect Instagram": "Conectar o Instagram",
    "Instagram disconnected. Your credentials file was not touched.": "Instagram desconectado. Seu arquivo de credenciais não foi alterado.",
    "Waiting for the sign-in ...": "Esperando o login ...",
    "Not connected": "Não conectado",
    "OAuth client file (client_secret.json)": "Arquivo do cliente OAuth (client_secret.json)",
    "Your own Google Cloud OAuth client of type Desktop app. The sign-in opens in this PC's browser.":
      "Seu cliente OAuth do Google Cloud do tipo app para computador. O login abre no navegador deste PC.",
    "Credentials file (JSON)": "Arquivo de credenciais (JSON)",
    "How to set it up": "Como configurar",

    // editor
    "Full": "Tela cheia",
    "Caption punch": "Legenda em destaque",
    "Split": "Dividir",
    "Square": "Quadrado",
    "Speaker": "Quem fala",
    "Gameplay": "Jogo",
    "Resize": "Redimensionar",
    "Drag to move the captions": "Arraste para mover as legendas",
    "The caption covers a face": "A legenda cobre um rosto",
    "Auto position": "Posição automática",
    "Let the layout place the captions": "Deixar o layout posicionar as legendas",
    "Drag to change the start": "Arraste para mudar o início",
    "Drag to change the end": "Arraste para mudar o fim",
    "Start": "Início",
    "End": "Fim",
    "In": "Início",
    "Out": "Fim",
    "Smooth join: click for a cut": "Junção suave: clique para corte seco",
    "Cut: click for a smooth join": "Corte seco: clique para junção suave",
    "Smooth needs the same layout and crop size on both sides": "A junção suave exige o mesmo layout e tamanho de recorte dos dois lados",
    "Start (s)": "Início (s)",
    "End (s)": "Fim (s)",
    "Play / pause (Space)": "Tocar / pausar (Espaço)",
    "Play": "Tocar",
    "Pause": "Pausar",
    "Move the playhead inside the clip first.": "Primeiro coloque o cursor dentro do corte.",
    "Too close to the edge of a segment.": "Muito perto da borda de um trecho.",
    "Move the playhead inside the segment, after its first frame.": "Coloque o cursor dentro do trecho, depois do primeiro quadro.",
    "Keyframe added. Drag the box to move the crop at this time.": "Keyframe adicionado. Arraste a caixa para mover o recorte neste ponto.",
    "Layout of this segment": "Layout deste trecho",
    "Smooth easing": "Movimento suave",
    "Linear": "Linear",
    "Keyframe easing": "Tipo de movimento",
    "Split at the playhead (S)": "Dividir na posição atual (S)",
    "Merge": "Juntar",
    "Join this segment with the one before it": "Juntar este trecho com o anterior",
    "Add a keyframe at the playhead": "Adicionar um keyframe na posição atual",
    "Delete key": "Apagar keyframe",
    "Delete the keyframe at the playhead (Delete)": "Apagar o keyframe na posição atual (Delete)",
    "Auto-reframe": "Reenquadrar sozinho",
    "Follow the face with keyframes (needs OpenCV)": "Seguir o rosto com keyframes (precisa do OpenCV)",
    "Reset to auto-detected": "Voltar ao detectado",
    "Put this segment's crop back to the detected one": "Volta o recorte deste trecho ao detectado",
    "Undo": "Desfazer",
    "Undo (Ctrl+Z)": "Desfazer (Ctrl+Z)",
    "Redo": "Refazer",
    "Redo (Ctrl+Shift+Z)": "Refazer (Ctrl+Shift+Z)",
    "Merge with the segment before": "Juntar com o trecho anterior",
    "Delete keyframe (Delete)": "Apagar keyframe (Delete)",
    "Reset crop to auto-detected": "Voltar ao recorte detectado",
    "More editing actions": "Mais ações de edição",
    "Finding faces in the clip ...": "Procurando rostos no corte ...",
    "Auto-reframe did not finish.": "O reenquadramento não terminou.",
    "Auto-reframe done.": "Reenquadramento concluído.",
    "The style's own": "A do próprio estilo",
    "Effects": "Efeitos",
    "On the payoff and hype words; faces stay in view": "No auge e nas palavras fortes; os rostos continuam visíveis",
    "The brand kit comes from Settings. An intro card delays the hook, so keep it short. The preview does not show effects; Render does.":
      "A marca vem de Configurações. A tela de abertura atrasa o gancho, então deixe curta. A prévia não mostra os efeitos; o vídeo renderizado mostra.",
    "Set up a brand kit in Settings to use it here. The preview does not show effects; Render does.":
      "Configure sua marca em Configurações para usar aqui. A prévia não mostra os efeitos; o vídeo renderizado mostra.",
    "Back to the last rendered version.": "De volta à última versão renderizada.",
    "Saved. Title, description and hashtags are in clips.json.": "Salvo. Título, descrição e hashtags estão em clips.json.",
    "Render": "Renderizar",
    "Write a new CapCut draft of this edit": "Criar um novo projeto do CapCut com esta edição",
    "Save as CapCut draft": "Salvar como projeto do CapCut",
    "Save": "Salvar",
    "Drop the saved changes and go back to the last rendered version": "Descarta as mudanças e volta à última versão renderizada",
    "Discard changes": "Descartar mudanças",
    "No edits rendered yet. Render makes a new MP4 (named _2, _3, ...) next to the original.":
      "Nenhuma edição renderizada. Renderizar cria um novo MP4 (com _2, _3, ...) ao lado do original.",
    "Compare": "Comparar",
    "No MP4 of the original clip.": "O corte original não tem MP4.",
    "Play both": "Tocar os dois",
    "Seek both videos": "Avançar os dois vídeos",
    "Pause both": "Pausar os dois",
    "Before (original)": "Antes (original)",
    "Export audit of the original": "Auditoria do original",
    "Choose what each part of the clip shows. Split at the playhead to give a part its own layout and crop; keyframes pan the crop.":
      "Escolha o que cada parte do corte mostra. Divida na posição atual para dar a um trecho layout e recorte próprios; keyframes movem o recorte.",
    "Back to clips": "Voltar aos cortes",
    "Source": "Original",
    "Drag a box to move it; drag its corner to resize. With keyframes, dragging at the playhead moves the crop at that time.":
      "Arraste a caixa para mover; arraste o canto para redimensionar. Com keyframes, arrastar move o recorte naquele ponto.",
    "Only the clip's window is available (the original stream file is not on this PC).": "Só o trecho do corte está disponível (o arquivo original da live não está neste PC).",
    "In (s)": "Início (s)",
    "Out (s)": "Fim (s)",
    "Snap to words": "Ajustar às palavras",
    "Output": "Resultado",
    "Live preview of the render. Drag the captions up or down; they snap to a safe zone.": "Prévia do vídeo. Arraste as legendas para cima ou para baixo; elas se encaixam em uma área segura.",
    "Caption words": "Palavras da legenda",
    "Fix a misspelled word in place (or click its chip on the timeline). Timings stay the same.": "Corrija uma palavra errada aqui (ou clique nela na linha do tempo). Os tempos não mudam.",
    "Caption position": "Posição da legenda",
    "Hook": "Gancho",
    "Hook headline": "Título do gancho",
    "Post text": "Texto do post",
  };

  // Strings with numbers or names inside.
  const RULES = [
    [/^(\d+) min ago$/, "há $1 min"],
    [/^(\d+) h ago$/, "há $1 h"],
    [/^(\d+) days? ago$/, (m, n) => `há ${n} ${n === "1" ? "dia" : "dias"}`],
    [/^(\d+) days?$/, (m, n) => `${n} ${n === "1" ? "dia" : "dias"}`],
    [/^(\d+) clips?$/, (m, n) => `${n} ${n === "1" ? "corte" : "cortes"}`],
    [/^(\d+) of (\d+) clips?$/, "$1 de $2 cortes"],
    [/^(.+) copied\.$/, "$1: copiado."],
    [/^Request failed \(HTTP (\d+)\)$/, "O pedido falhou (HTTP $1)"],
    [/^Upload failed \(HTTP (\d+)\)$/, "Falha no envio (HTTP $1)"],
    [/^Uploading (.+) \.\.\.$/, "Enviando $1 ..."],
    [/^Uploaded: (.+)$/, "Enviado: $1"],
    [/^Uploaded (.+)\.$/, "$1 enviado."],
    [/^#(\d+) in the queue$/, "Nº $1 na fila"],
    [/^Log: (.+)$/, "Registro: $1"],
    [/^Open (.+)$/, "Abrir $1"],
    [/^Edit (.+)$/, "Editar $1"],
    [/^Publish (.+)$/, "Publicar $1"],
    [/^Watch (.+)$/, "Assistir $1"],
    [/^Download (.+)$/, "Baixar $1"],
    [/^Frame of clip (\d+)$/, "Imagem do corte $1"],
    [/^Score (\d+) of 100\. Show the breakdown\.$/, "Nota $1 de 100. Ver o detalhamento."],
    [/^Score (\d+) \/ 100$/, "Nota $1 / 100"],
    [/^Ready (\d+) s after the moment$/, "Pronto $1 s depois do momento"],
    [/^Queued: (.+)$/, "Na fila: $1"],
    [/^Posted (.+)$/, "$1 postado"],
    [/^All clips of job (.+)$/, "Todos os cortes do projeto $1"],
    [/^Clip (\d+)$/, "Corte $1"],
    [/^(.+) is now the default (\w+) style\.$/, "$1 agora é o estilo padrão."],
    [/^Posts to (.+)\.$/, "Posta em $1."],
    [/^Connected: (.+)$/, "Conectado: $1"],
    [/^Segment (\d+) of (\d+)$/, "Trecho $1 de $2"],
    [/^Segment (\d+)(.*)$/, "Trecho $1$2"],
    [/^Length (.+) s$/, "Duração $1 s"],
    [/^Caption word (\d+)$/, "Palavra $1 da legenda"],
    [/^After \((.+)\)$/, "Depois ($1)"],
    [/^Rendering (.+) in the background \.\.\.$/, "Renderizando $1 em segundo plano ..."],
  ];

  const ATTRS = ["title", "aria-label", "placeholder"];
  // User content and logs are never translated.
  const SKIP = "script, style, pre, code, textarea, [translate='no']";
  const seen = new WeakMap(); // node -> { key -> { src, out } }
  let lang = null;
  try { lang = localStorage.getItem("sc_lang"); } catch (e) { lang = null; }
  if (lang !== "pt" && lang !== "en") lang = /^pt/i.test(navigator.language || "") ? "pt" : "en";

  function translate(text) {
    const core = text.trim().replace(/\s+/g, " ");
    if (!core) return text;
    let out = Object.prototype.hasOwnProperty.call(PT, core) ? PT[core] : null;
    for (let i = 0; out === null && i < RULES.length; i++) {
      if (RULES[i][0].test(core)) out = core.replace(RULES[i][0], RULES[i][1]);
    }
    return out === null ? text : text.match(/^\s*/)[0] + out + text.match(/\s*$/)[0];
  }

  // Sets one text (a text node or an attribute) to the current language, remembering the English source.
  function apply(node, key, read, write) {
    const now = read();
    let all = seen.get(node);
    if (!all) seen.set(node, (all = {}));
    let rec = all[key];
    if (!rec || rec.out !== now) rec = all[key] = { src: now, out: now }; // new or changed by the app
    const next = lang === "pt" ? translate(rec.src) : rec.src;
    rec.out = next;
    if (next !== now) write(next);
  }

  function doText(n) {
    if (n.parentElement && n.parentElement.closest(SKIP)) return;
    apply(n, "text", () => n.data, (v) => { n.data = v; });
  }

  function doAttrs(el) {
    for (const a of ATTRS) {
      if (el.hasAttribute(a)) apply(el, a, () => el.getAttribute(a), (v) => el.setAttribute(a, v));
    }
  }

  function walk(root) {
    if (root.nodeType === Node.TEXT_NODE) return doText(root);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    doAttrs(root);
    const it = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let n = it.nextNode(); n; n = it.nextNode()) {
      if (n.nodeType === Node.TEXT_NODE) doText(n);
      else doAttrs(n);
    }
  }

  function setup() {
    const btn = document.getElementById("lang-toggle");
    const paint = () => {
      document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
      btn.textContent = lang === "pt" ? "PT" : "EN";
      const tip = lang === "pt" ? "Mudar para inglês" : "Switch to Portuguese";
      btn.title = tip;
      btn.setAttribute("aria-label", tip);
    };
    btn.addEventListener("click", () => {
      lang = lang === "pt" ? "en" : "pt";
      try { localStorage.setItem("sc_lang", lang); } catch (e) { /* private mode: not remembered */ }
      paint();
      walk(document.body);
    });
    new MutationObserver((list) => {
      for (const m of list) {
        if (m.type === "childList") m.addedNodes.forEach(walk);
        else if (m.type === "characterData") doText(m.target);
        else doAttrs(m.target);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    paint();
    walk(document.body);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
