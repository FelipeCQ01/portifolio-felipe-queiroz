# Etapa 1: usa o Node para transformar o código React em HTML, CSS e JS prontos.
FROM node:24-alpine AS build
WORKDIR /app
# As dependências vêm antes do código para o Docker reaproveitar esta camada.
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# O telefone vem de fora, pelo docker-compose.yml, para não ficar no repositório.
ARG VITE_TELEFONE
ENV VITE_TELEFONE=$VITE_TELEFONE
RUN npm run build

# Etapa 2: a imagem final tem só o Nginx e o site pronto, sem Node.
FROM nginx:stable-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
