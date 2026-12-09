# Portfólio de Felipe Costa Queiroz

Site em React, TypeScript e Tailwind CSS (Vite), servido pelo Nginx dentro de um container Docker.

## Rodar

Só precisa do Docker Desktop aberto. Não precisa instalar o Node.

| Comando | O que faz |
|---|---|
| `docker compose up -d --build` | Monta e liga o site em http://localhost:8080 |
| `docker compose down` | Desliga o site |
| `docker compose up dev` | Modo edição em http://localhost:5173, atualiza ao salvar (Ctrl+C para sair) |
| `docker compose logs site` | Mostra os registros do site |

## Como funciona

1. O `Dockerfile` é a receita. Na primeira etapa, o Node transforma o código React em arquivos prontos. Na segunda, só esses arquivos vão para uma imagem com o Nginx.
2. A **imagem** é o pacote pronto que sai dessa receita.
3. O **container** é a imagem em execução.
4. O `docker-compose.yml` guarda as configurações para ligar tudo com um comando. Em `8080:80`, 8080 é a porta do computador e 80 é a do container.

A imagem é uma cópia do código no momento do build. Depois de mudar algo, rode `docker compose up -d --build` de novo.

## Editar o conteúdo

Os dados do site e do currículo ficam em `src/data/perfil.ts`. Alguns textos de apresentação ficam nos arquivos de `src/components`.

## Atualizar o currículo em PDF

1. Edite `src/data/perfil.ts` e rode `docker compose up -d --build`.
2. Abra http://localhost:8080/curriculo e clique em **Salvar em PDF**.
3. Salve como `public/curriculo-felipe-queiroz.pdf` e rode o build de novo.

Para a versão com telefone, abra `/curriculo?tel=` seguido do DDD e do número. Não salve essa versão em `public`, porque ela iria para o GitHub.

## Publicar na Vercel

Importe este repositório em vercel.com e clique em **Deploy**. O `vercel.json` já tem a configuração necessária, e cada `git push` na `main` atualiza o site.
