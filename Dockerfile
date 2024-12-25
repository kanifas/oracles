FROM node:22-slim as dependencies
WORKDIR /app
COPY package*.json ./
RUN npm i --legacy-peer-deps

FROM node:22-slim as builder
WORKDIR /app
COPY . .
COPY --from=dependencies /app/node_modules ./node_modules
RUN npm run build

FROM node:22-slim as runner
WORKDIR /app
ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000
CMD ["npm", "run", "start"]

#======================================

# команду по умолчанию для запуска при запуске контейнера из образа
# CMD ["npm", "run", "dev"]

#FROM base as builder
#WORKDIR /app
#COPY . .
#RUN npm run build

#FROM base as production
#WORKDIR /app

#ENV NODE_ENV=production
#RUN npm ci --legacy-peer-deps


#RUN addgroup -g 1001 -S nodejs
#RUN adduser -S nextjs -u 1001
#USER nextjs


#COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
#COPY --from=builder /app/node_modules ./node_modules
#COPY --from=builder /app/package.json ./package.json
#COPY --from=builder /app/public ./public

#CMD npm start

#FROM base as dev
#ENV NODE_ENV=development
#RUN npm i --legacy-peer-deps
#COPY . .
#CMD npm run dev
