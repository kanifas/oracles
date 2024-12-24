FROM node:latest

WORKDIR /app

COPY package*.json ./

# Во время сборки образа
# и каждая RUNинструкция создает новый слой в образе Docker
# RUN npm i --legacy-peer-deps
RUN npm i --legacy-peer-deps

COPY . .

# RUN npm run build
# CMD ["npm", "run", "start"]

# команду по умолчанию для запуска при запуске контейнера из образа
CMD ["npm", "run", "dev"]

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
