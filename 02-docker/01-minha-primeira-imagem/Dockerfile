FROM nginx:alpine

# Criando diretorio de trabalho 
WORKDIR /usr/share/nginx/html

# Não quero usar o index que vem por padrao
RUN rm -f index.html

# Copiando o index.html que está no local e colocando dentro da pasta do diretorio de trabalho
COPY index.html .

# Documentando que essa imagem vai expor a porta interna do meu container
EXPOSE 80

# Pesquisar:
CMD ["nginx", "-g", "daemon off;"]

# Para criar um Docker Image usa-se docker build
#Pesquisar sobre o cache do Docker