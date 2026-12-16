# LouvorSync — Pibi Exército de Deus

Dashboard do ministério de louvor com login, busca de músicas por tom, vídeos do YouTube dentro do site e escala trimestral.

## Publicar no GitHub (teste gratuito)

1. Acesse https://github.com/new e crie um repositório público chamado `louvorsync` (ou outro nome).
2. Clique em **Add file → Upload files** e envie o arquivo `index.html`.
3. Vá em **Settings → Pages**.
4. Em **Branch**, selecione `main` e pasta `/ (root)`. Salve.
5. Aguarde 1-2 minutos. O GitHub informará a URL pública, ex.: `https://SEU-USUARIO.github.io/louvorsync/`
6. Abra essa URL no celular/PC para testar.

Alternativa rápida: arrastar o `index.html` para o repositório recém-criado.

## Acesso de teste (login)

- E-mail: `admin@pibi.com`
- Senha: `123456`

Também é possível clicar em **Criar conta** na tela inicial e cadastrar novos usuários. Os usuários ficam salvos no navegador (localStorage) nesta versão de teste — sem servidor/banco de dados.

## Recursos

- Assistir vídeo do YouTube dentro da plataforma (modal com player incorporado)
- Pesquisar música por título/artista
- Filtrar por tom desejado: exato ou parecido/perto (±2 semitons, com indicação +/− semitons)
- Buscar no YouTube dentro do site (player de busca incorporado + link para resultados)
- Cadastro de cantores (voz, função, tom confortável, WhatsApp)
- Cadastro de banda/nomes (vocal, backing, bateria, guitarra, violão, teclado, contrabaixo)
- Escalas com data, cantor e cada instrumento selecionável pelos nomes cadastrados
- Escala trimestral: gera todos os domingos de 3 meses, imprimir/PDF e enviar por WhatsApp
- Design escuro/dourado estilo igrejas atuais (Lagoinha), ministério Pibi Exército de Deus

## Observações

- Para login compartilhado entre vários celulares e sincronização em tempo real, o próximo passo é ligar um backend (ex.: Supabase/Firebase) — esta versão salva no navegador de cada aparelho.
- O YouTube pode bloquear a busca incorporada em alguns casos; nesse caso o app mostra o botão para abrir os resultados no YouTube e colar o link do vídeo no cadastro da música.
