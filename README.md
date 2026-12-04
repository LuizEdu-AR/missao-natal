# Uma Missão de Natal — Jocilda & Francisco
Jogo natalino em homenagem aos pais, desenvolvido para Dependabilidade e Segurança — UFERSA.

## Executar
Requisitos: Node.js 20 ou 22 e npm.
```bash
npm install
npm run dev
```
Abra a URL exibida pelo Vite. Use setas ou A/D (ou botões de toque). Colete 20 presentes em 45 segundos, evitando pedras. Três vidas. O recorde fica no navegador; o som pode ser silenciado.

## Build e AWS Amplify
```bash
npm run build
npm run preview
```
Envie o repositório ao GitHub e conecte a branch main no Amplify Hosting. O amplify.yml instala dependências e publica dist. Alternativamente, compacte o conteúdo de dist para deploy manual.

No ACM em us-east-1, solicite certificado público RSA 2048 para `*.SEUNOME.SEUGRUPO.dep.ufersa.dev.br`, com validação DNS. Crie o CNAME de validação na zona pública delegada e aguarde Issued. No Amplify, em Hosting > Custom domains, adicione o domínio base, associe o subdomínio natal à branch main e selecione Custom SSL certificate, escolhendo o certificado ACM. Configure os registros DNS indicados pelo Amplify e aguarde Available. Não altere registros existentes de outras atividades. O grupo e as permissões AWS Academy precisam ser confirmados.

Entregue prints da aplicação em `https://natal.SEUNOME.SEUGRUPO.dep.ufersa.dev.br` e do certificado apresentado pelo navegador (SAN wildcard). Não há backend, credenciais ou serviços pagos adicionais configurados no código.

## Arquitetura
- `src/components`: UI compartilhada.
- `src/pages`: telas do jogo e estilos locais.
- `src/features/game`: motor, renderização Canvas, controles, hooks e testes.
- `src/hooks`: áudio e recorde.
- `src/services`: persistência local.
- `src/styles`: estilos globais.

Execute `npm test` para testar as regras do motor sem dependências externas.
