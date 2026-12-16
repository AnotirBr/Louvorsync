# LouvorSync rodando no GitHub Pages

O LouvorSync já está configurado para rodar no servidor do GitHub através do **GitHub Pages**.

## Arquivos desta publicação

- `index.html` — aplicativo LouvorSync (Pibi Exército de Deus)
- `.github/workflows/deploy-pages.yml` — publicação automática a cada push na branch `main`
- `.nojekyll` — evita bloqueio de arquivos pelo Jekyll

## Como ativar (uma única vez)

O workflow já foi adicionado ao repositório. Para concluir a ativação:

1. No GitHub, abra o repositório **AnotirBr/Louvorsync**.
2. Vá em **Settings → Pages**.
3. Em **Build and deployment → Source**, selecione **GitHub Actions**.
4. Vá em **Actions** e aguarde o workflow **Deploy LouvorSync to GitHub Pages** ficar verde/concluído.
5. Abra a URL informada no GitHub Pages, normalmente:
   `https://anotirbr.github.io/Louvorsync/`

## Login de teste

- E-mail: `admin@pibi.com`
- Senha: `123456`

## Atualização futura

Sempre que um novo commit for feito na branch `main`, o GitHub Pages publica o `index.html` automaticamente.
